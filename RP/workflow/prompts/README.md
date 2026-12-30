# Prompt RP (PR-RP-B1..B5)

Mỗi prompt một file `PR-RP-Bn_v<version>.md`, có: mục đích, prompt gốc trong library (`prompts/PROMPT_LIBRARY.md`), biến đầu vào (`{kb}`, `{srs}`, `{review_log}`, `{conditions}`, `{tc}`, `{evidence}`), định dạng output, tham số model, change log.

| Prompt | Dựa trên (library v2) | Tác vụ | Version | Trạng thái |
|---|---|---|---|---|
| PR-RP-B1 | PR-A1-01 v1.0 | B1 review yêu cầu | v1.0 | Đạt chạy thử #1 – chờ RP-3 |
| PR-RP-B2 | PR-A2-EP/BVA/DT/ST v1.0 + PR-A2-V2 v2.0 | B2 test condition | v1.0 | Đạt chạy thử #11 – chờ RP-3 |
| PR-RP-B3 | PR-A3-TC v1.0 | B3 8 test case | v1.0 | Đạt chạy thử #16 – chờ RP-3 |
| PR-RP-B4 | PR-A4-CODE v1.0 | B4 script regression | v0.2 | Đạt bản hiện tại (trial #15); phần v4 chờ sau Baseline A4 |
| PR-RP-B5 | PR-A5-01 v1.0 | B5 RCA | v1.0 | Đạt chạy thử #14 – chờ RP-3 |

Không được đưa nội dung KB-06 mục 4 vào prompt khi soạn hay chạy thử – chỉ dùng biến `{kb}` và điền lúc đo After.

Chạy bằng `RP/workflow/rp_ai_runner.py` trên Colab (Gemini, `llm_client`): raw output + input đã gửi → `RP/raw_ai_output/<ngày>_<trial|after>_PR-RP-Bn_<lần>.txt`, log token → `RP/rp_llm_calls.csv`. Chế độ `trial` tự chặn input có tên gợi ý bộ B (mục 4 / điểm thưởng).
