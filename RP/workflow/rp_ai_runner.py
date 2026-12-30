# RP-2 / RP-4 – chạy 1 prompt PR-RP-Bn trên Colab bằng llm_client (Gemini), lưu raw output NGUYÊN VĂN + log token.
# Ô này CHỈ gọi AI + lưu bằng chứng + gắn cờ trích dẫn. Giữ/sửa/loại là việc của BẠN (cổng review trong WORKFLOW.md).
#
# Cách dùng trong Colab (sau Cell 1 nạp Secrets GEMINI_API_KEY, LLM_MODEL):
#   1. Upload repo (hoặc git clone) vào /content/repo; upload input vào /content/rp_input/
#   2. Sửa khối CẤU HÌNH bên dưới rồi chạy ô.
import os, sys, re, json, pathlib, datetime as dt

# ===================== CẤU HÌNH (sửa mỗi lần chạy) =====================
# Có thể đặt MODE/TASK/VERSION/INPUTS/CFG ở ô trước rồi exec(open(...).read()) – giá trị đã đặt sẽ được giữ.
MODE = globals().get("MODE", "trial")        # "trial" (RP-2, dữ liệu lab cũ / bộ A đã đo) hoặc "after" (RP-4, bộ B – chỉ sau freeze)
TASK = globals().get("TASK", "B1")           # B1..B5
VERSION = globals().get("VERSION", "v0.1")   # version prompt trong RP/workflow/prompts/
INPUTS = globals().get("INPUTS", {           # biến -> "text:<chuỗi>" | "repo:<đường dẫn trong repo>" | "<file trong /content/rp_input>"; nhiều nguồn nối bằng " + "
    "scope": "text:<mô tả phạm vi 1 dòng>",
    "kb": "<file KB>.md",
    "srs": "<file REQ liên quan>.md",
})
CFG = globals().get("CFG", {"temperature": 0.2, "max_tokens": 6000})   # giữ đúng tham số trong file prompt; đổi thì ghi prompt_record
# =======================================================================

assert os.environ.get("GEMINI_API_KEY") and os.environ.get("LLM_MODEL"), "Chạy Cell 1 (nạp Secrets) trước"
REPO = pathlib.Path("/content/repo"); IN = pathlib.Path("/content/rp_input")
sys.path.insert(0, str(REPO / "F6-2/notebook")); sys.path.insert(0, "/content")   # ưu tiên llm_client.py trong /content
from llm_client import LLM

# Chống rò rỉ bộ B: ở chế độ trial không cho input có dấu hiệu KB-06 mục 4 / điểm thưởng
if MODE == "trial":
    bad = [v for v in INPUTS.values() if re.search(r"(muc[_ -]?4|mục[_ -]?4|diem[_ -]?thuong|điểm[_ -]?thưởng|loyalty|bonus)", v, re.I)]
    assert not bad, f"Trial không được dùng dữ liệu bộ B: {bad}"
assert MODE in ("trial", "after") and re.fullmatch(r"B[1-5]", TASK)

pfile = REPO / f"RP/workflow/prompts/PR-RP-{TASK}_{VERSION}.md"
md = pfile.read_text(encoding="utf-8")
prompt = re.search(r"```text\n(.*?)\n```", md, re.S).group(1)
def load(spec):
    if spec.startswith("text:"): return spec[5:]
    parts = []
    for one in spec.split(" + "):
        path = REPO / one[5:] if one.startswith("repo:") else IN / one
        parts.append(path.read_text(encoding="utf-8"))
    return "\n\n".join(parts)
vals = {k: load(v) for k, v in INPUTS.items()}
need = set(re.findall(r"\{([a-z_]+)\}", prompt))      # mọi biến trong prompt phải có trong INPUTS (B2 cần cả pfx)
missing = need - set(vals); assert not missing, f"Thiếu biến: {missing}"
for k, v in vals.items():                      # thay thế có tên (không dùng str.format: prompt B4 có ${...})
    prompt = prompt.replace("{" + k + "}", v)

PID = f"PR-RP-{TASK} {VERSION}"
stamp = dt.datetime.now(dt.timezone(dt.timedelta(hours=7)))
RAW = REPO / "RP/raw_ai_output"; RAW.mkdir(parents=True, exist_ok=True)
idx = [int(m.group(1)) for f in RAW.glob(f"{stamp:%Y-%m-%d}_{MODE}_PR-RP-{TASK}_*.txt")
       if (m := re.search(r"_(\d+)\.txt$", f.name))]
n = max(idx, default=0) + 1                     # số lần = lớn nhất hiện có + 1 (không ghi đè lần cũ)
(RAW / f"{stamp:%Y-%m-%d}_{MODE}_PR-RP-{TASK}_{n}_input.txt").write_text(prompt, encoding="utf-8")   # input đã gửi AI
llm = LLM(log_file=str(REPO / "RP/rp_llm_calls.csv"))
text = llm.chat([{"role": "user", "content": prompt}], **CFG)
raw_file = RAW / f"{stamp:%Y-%m-%d}_{MODE}_PR-RP-{TASK}_{n}.txt"
raw_file.write_text(text, encoding="utf-8")                      # NGUYÊN VĂN – không sửa file này
print(f"{PID} | file prompt {pfile.name} | {MODE} | model {llm.model} | {CFG} | {stamp:%Y-%m-%d %H:%M:%S} (+07) -> {raw_file.name}")
print("→ Ghi 1 dòng vào RP/prompt_record.md" + (" và RP/workflow/trial_log.md" if MODE == "trial" else ""))

# Kiểm tra máy (chỉ gắn cờ): trích dẫn có nguyên văn trong input không
if TASK in ("B1", "B2", "B3", "B5"):
    m = re.search(r"\[.*\]", text, re.S)
    try:
        items = json.loads(m.group(0)) if m else None
    except json.JSONDecodeError as e:
        items = None; print("⚠️ JSON không parse được:", e, "→ nếu bị cắt: tăng max_tokens, ghi lần lỗi vào prompt_record rồi chạy lại")
    if items is not None:
        norm = lambda s: re.sub(r"\s+", " ", str(s).replace("**", "").replace("*", "")).strip()
        corpus = norm(" ".join(vals.values()))
        qkey = {"B1": "quote", "B2": "source_quote"}.get(TASK)
        print(f"{len(items)} phần tử" + (" (B3 phải đúng 8)" if TASK == "B3" else ""))
        for i, it in enumerate(items, 1):
            flag = ""
            if qkey:
                q = norm(it.get(qkey, "")); flag = "Q✓" if q and q in corpus else "Q✗"
            print(f"{i:02d} [{flag}] " + " | ".join(norm(it.get(k, ""))[:70] for k in list(it)[:4]))
        if qkey: print("\nQ✗ = trích dẫn không có nguyên văn trong input → nghi bịa, kiểm chứng tay trước khi Keep/Edit/Reject.")
        if TASK == "B3":                          # cổng máy cho tiêu chí tác vụ 3 (chỉ gắn cờ)
            bad_id = [it.get("tc_id") for it in items if not re.fullmatch(r"TC-B3-0[1-8]", str(it.get("tc_id", "")))]
            hoac = [it.get("tc_id") for it in items if re.search(r"\bhoặc\b|có thể", str(it.get("expected_result", "")), re.I)]
            print(f"Cờ B3: số TC = {len(items)} (cần 8) | tc_id sai định dạng: {bad_id or 'không'} | expected có 'hoặc/có thể': {hoac or 'không'}")
