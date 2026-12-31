# RP-4 – Ô Colab đo After bộ B (KB-06 mục 4 – Điểm thưởng), workflow v1.0 FROZEN

> Mỗi tác vụ: **bấm giờ trên máy trước** (`python RP/tools/rp_timer.py start B<n> "…"`) → chạy ô AI → **HV tự review** theo cổng review trong `WORKFLOW.md` (không dùng thêm AI nào khác, kể cả trợ lý Claude, vì không có trong workflow đã freeze) → lưu sản phẩm vào `RP/setB/` → `stop B<n> --ok yes|no --note "<số thật>"` → commit.
> Thời gian gọi AI, chờ CI và review đều tính vào tác vụ. Model giữ đúng như trial: `gemini-3.5-flash-lite`, temperature theo prompt.

## Ô A0 – Chuẩn bị (chạy 1 lần, không tính giờ)
**Không chạy lại A0 giữa chừng**: ô này xóa và clone lại `/content/repo` → mất raw output After chưa tải về (chạy A6 trước nếu buộc phải chạy lại).
Chạy trước: ô nạp Secrets + ô `%%writefile /content/llm_client.py`.
```python
!rm -rf /content/repo && git clone -q https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7.git /content/repo
!pip -q install openai
import os, re, pathlib; IN = pathlib.Path("/content/rp_input"); IN.mkdir(exist_ok=True)
from google.colab import files
print("Upload KB-06_Khuyen_mai_thanh_vien.md và 02_SRS_Storefront.md (bộ tài liệu khóa, 02_Requirements/)")
for n, b in files.upload().items(): (IN / n).write_bytes(b)
kb = (IN / "KB-06_Khuyen_mai_thanh_vien.md").read_text(encoding="utf-8")
m4 = [l for l in kb.splitlines() if re.match(r"\s*4\.\s", l)]          # CHỈ mục 4 (điểm thưởng) – phạm vi bộ B
assert len(m4) == 1, m4
(IN / "kb06_muc4.md").write_text("KB-06 – Khuyến mãi và thành viên (SaoMai Tools), mục 4:\n" + m4[0] + "\n", encoding="utf-8")
print((IN / "kb06_muc4.md").read_text(encoding="utf-8"))
RUN = "/content/repo/RP/workflow/rp_ai_runner.py"
```

## Ô A1 – B1 review yêu cầu điểm thưởng
```python
MODE, TASK, VERSION = "after", "B1", "v1.0"
CFG = {"temperature": 0.2, "max_tokens": 6000}
INPUTS = {"scope": "text:KB-06 mục 4 – Điểm thưởng (tích, đổi, hết hạn, loại trừ thẻ quà tặng) và REQ SRS liên quan",
          "kb": "kb06_muc4.md", "srs": "02_SRS_Storefront.md"}
exec(open(RUN, encoding="utf-8").read())
```
→ HV review từng phát hiện (Q✓/Q✗, đúng loại, không bịa) → `RP/setB/B1_review_log.csv` → upload bản đã review vào Colab tên `B1_review_log.csv` cho ô A2.

## Ô A2 – B2 test condition
```python
from google.colab import files
for n, b in files.upload().items(): (IN / n).write_bytes(b)        # B1_review_log.csv (bản HV đã review)
MODE, TASK, VERSION = "after", "B2", "v1.0"
CFG = {"temperature": 0.2, "max_tokens": 8000}
INPUTS = {"kb": "kb06_muc4.md", "srs": "02_SRS_Storefront.md", "rv": "B1_review_log.csv", "pfx": "text:B2"}
exec(open(RUN, encoding="utf-8").read())
```
→ HV review → `RP/setB/B2_conditions.csv` → upload bản đã review tên `B2_conditions.csv` cho ô A3.

## Ô A3 – B3 8 test case
```python
for n, b in files.upload().items(): (IN / n).write_bytes(b)        # B2_conditions.csv (bản HV đã review)
MODE, TASK, VERSION = "after", "B3", "v1.0"
CFG = {"temperature": 0.2, "max_tokens": 8000}
INPUTS = {"kb": "kb06_muc4.md", "srs": "02_SRS_Storefront.md",
          "map": "repo:RP/workflow/trial_inputs/toolshop_map.md", "cond": "B2_conditions.csv"}
exec(open(RUN, encoding="utf-8").read())
```
→ HV review 8 TC: Keep / Minor-edit / Major-edit / Reject (acceptance = (Keep + Minor) / 8) → `RP/setB/B3_testcases.csv`.

## Ô A4 – B4 script regression luồng hóa đơn
Trước ô: chọn 1 TC luồng hóa đơn đã review của B3, lưu thành `b4_tc.txt`; dùng codegen/DevTools ghi `data-test` của trang hóa đơn vào `b4_locators.md`; upload cả 2.
```python
for n, b in files.upload().items(): (IN / n).write_bytes(b)        # b4_tc.txt, b4_locators.md
MODE, TASK, VERSION = "after", "B4", "v1.0"
CFG = {"temperature": 0.2, "max_tokens": 6000}
INPUTS = {"tc": "b4_tc.txt",
          "pom": "repo:tests/fixtures.ts + repo:pages/ProductPage.ts + repo:pages/CheckoutPage.ts + repo:tests/rp/A4_regression.spec.ts",
          "locators": "b4_locators.md",
          "versions": "repo:RP/setA/A4_ci_run.md"}
exec(open(RUN, encoding="utf-8").read())
```
→ HV đọc code (cổng review B4) → `tests/rp/B4_regression.spec.ts` → push → Actions **rp-two-versions** với spec đó → link run vào `RP/setB/B4_ci_run.md`.

## Ô A5 – B5 RCA 1 lỗi with-bugs (khác A5-3 và bộ A)
Trước ô: HV tự tái hiện lỗi ≥ 2 lần, ghi bằng chứng hộp đen vào `b5_bug.md` (triệu chứng, bước, so bản chuẩn, request/response, console), upload.
```python
for n, b in files.upload().items(): (IN / n).write_bytes(b)        # b5_bug.md
MODE, TASK, VERSION = "after", "B5", "v1.0"
CFG = {"temperature": 0.2, "max_tokens": 4000}
INPUTS = {"bug": "b5_bug.md"}
exec(open(RUN, encoding="utf-8").read())
```
→ HV kiểm chứng từng giả thuyết → `RP/setB/B5_BUG-RP-B.md`, `RP/setB/B5_RCA_worksheet.md`.

## Ô A6 – Tải raw output + log token về để commit
```python
!cd /content/repo && zip -qr /content/rp_after_out.zip RP/raw_ai_output RP/rp_llm_calls.csv
files.download("/content/rp_after_out.zip")
```
Lưu ý: file `*_input.txt` của B1–B3 chứa nguyên văn KB-06/SRS (tài liệu khóa) – trước khi commit lên repo public, thay đoạn đó bằng dòng ghi chú (như trial).
