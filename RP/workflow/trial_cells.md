# RP-2 – Ô Colab chạy thử workflow (dữ liệu lab cũ, KHÔNG dùng bộ A/B)

> Dữ liệu chạy thử lấy từ lab đã nộp (A1-4, A2-3, A3-2, A4-3, A5-3) và KB-02 – không đụng KB-06 (bộ A mục 1–2 chưa đo Baseline, bộ B mục 4 chỉ dùng ở RP-4).
> Thời gian chạy thử không tính vào KPI. Mỗi lần chạy: ghi 1 dòng `RP/prompt_record.md` (giai đoạn "RP-2 thử") + 1 dòng `RP/workflow/trial_log.md`.

## Ô 0 – Chuẩn bị (chạy 1 lần)
Chạy trước ô nạp Secrets của notebook (`GEMINI_API_KEY`, `LLM_MODEL` – model giữ cố định, vd `gemini-3.5-flash-lite`).
```python
!rm -rf /content/repo && git clone -q https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7.git /content/repo
!pip -q install openai
import os, pathlib; pathlib.Path("/content/rp_input").mkdir(exist_ok=True)
from google.colab import files
print("Upload KB-02_Van_chuyen.md (từ bộ tài liệu khóa, 02_Requirements/KB/)")
up = files.upload()
for n, b in up.items(): pathlib.Path("/content/rp_input", n).write_bytes(b)
print(os.listdir("/content/rp_input"))
RUN = "/content/repo/RP/workflow/rp_ai_runner.py"
```

## Ô 1 – B1 review yêu cầu (trial: 12 REQ của A1-4 + KB-02)
```python
MODE, TASK, VERSION = "trial", "B1", "v0.1"
CFG = {"temperature": 0.2, "max_tokens": 6000}
INPUTS = {"scope": "text:12 REQ Giỏ hàng & Checkout (A1-4) và chính sách vận chuyển KB-02",
          "kb": "KB-02_Van_chuyen.md", "srs": "repo:A1-4/input_srs_12req.md"}
exec(open(RUN, encoding="utf-8").read())
```

## Ô 2 – B2 test condition (trial: như A2-3, review = câu hỏi mở A1-4)
```python
MODE, TASK, VERSION = "trial", "B2", "v0.2"
CFG = {"temperature": 0.2, "max_tokens": 8000}
INPUTS = {"kb": "KB-02_Van_chuyen.md", "srs": "repo:A1-4/input_srs_12req.md",
          "rv": "repo:A2-3/notebook/A1_open_questions.md", "pfx": "text:T2"}
exec(open(RUN, encoding="utf-8").read())
```

## Ô 3 – B3 8 test case (trial: 16 condition Keep REQ-SF-01..04 của A2-3)
```python
MODE, TASK, VERSION = "trial", "B3", "v0.3"
CFG = {"temperature": 0.2, "max_tokens": 8000}
INPUTS = {"kb": "KB-02_Van_chuyen.md", "srs": "repo:A1-4/input_srs_12req.md",
          "map": "repo:RP/workflow/trial_inputs/toolshop_map.md",
          "cond": "repo:RP/workflow/trial_inputs/b3_conditions_A2-3_SF01-04.json"}
exec(open(RUN, encoding="utf-8").read())
```

## Ô 4 – B4 script regression (trial: TC-SF04-01 của A3-2, POM/fixture A4-3)
```python
MODE, TASK, VERSION = "trial", "B4", "v0.2"
CFG = {"temperature": 0.2, "max_tokens": 6000}
INPUTS = {"tc": "repo:RP/workflow/trial_inputs/b4_tc_A3-2_TC-SF04-01.json",
          "pom": "repo:tests/fixtures.ts + repo:pages/ProductPage.ts + repo:pages/CheckoutPage.ts",
          "locators": "repo:RP/workflow/trial_inputs/b4_locators_from_A4-3.md",
          "versions": "text:Chưa ghi nhận khác biệt v4 ↔ bản hiện tại cho luồng này."}
exec(open(RUN, encoding="utf-8").read())
```
Sau khi chạy: copy khối ```ts trong raw output thành `tests/rp/TRIAL_B4.spec.ts` (chỉ để thử, xóa trước khi freeze), push, chạy Actions → rp-two-versions với spec đó → ghi link run vào `trial_log.md`.

## Ô 5 – B5 RCA (trial: BUG-A5-03 của A5-3)
```python
MODE, TASK, VERSION = "trial", "B5", "v0.2"
CFG = {"temperature": 0.2, "max_tokens": 4000}
INPUTS = {"bug": "repo:RP/workflow/trial_inputs/b5_bug_A5-3_BUG-A5-03.md"}
exec(open(RUN, encoding="utf-8").read())
```
So sánh với kết quả RCA đã có ở `A5-3/RCA_Worksheet.md` (BUG-A5-03) để đánh giá prompt.

## Ô 6 – Tải kết quả về để commit
```python
!cd /content/repo && zip -qr /content/rp_trial_out.zip RP/raw_ai_output RP/rp_llm_calls.csv
files.download("/content/rp_trial_out.zip")
```
Giải nén vào repo trên máy (đè đúng đường dẫn), cập nhật `prompt_record.md` + `trial_log.md`, rồi commit.
