# Prompt record – A3-2 – DatNM7

> Theo mục 1.7 Lab Guide. Raw output nguyên văn trong `raw_ai_output/`. Log token: `a3_llm_calls.csv` (giờ UTC; +7 = giờ Việt Nam). Script: `notebook/A3_tc_gen.py` (ô (6) trong notebook Colab). Dữ liệu đưa vào AI: tài liệu khóa học (hư cấu) + 40 condition từ `A2-3/A2_Test_Design_Coverage.csv`.

| # | Prompt ID + version | Model + tham số (temperature, top_p, max_tokens) | Input (nguồn) | Raw output (đường dẫn) | Nguồn kiểm chứng (SRS/KB/Swagger/UAT) | Quyết định giữ/sửa/loại | Lý do | Thời gian |
|---|---|---|---|---|---|---|---|---|
| 1 | PR-A3-TC v1.0 (lô B1) | gemini-3.5-flash-lite, temperature 0.2, top_p mặc định, max_tokens 8000 | SRS mục 3–5 + KB-02 + KB-03 + bảng ánh xạ SRS↔Toolshop (Lab Guide mục 3) + condition 1–10 | `raw_ai_output/2026-12-05_PR-A3-TC-B1_1.txt` | SRS, KB-03 | 10 sinh | Xem `A3_Review_Decision_Log.csv` | 2026-12-05 15:52:20–15:52:26 (+07) |
| 2 | PR-A3-TC v1.0 (lô B2) | như trên | như trên + condition 11–20 | `raw_ai_output/2026-12-05_PR-A3-TC-B2_1.txt` | SRS, KB-02, KB-03 | 10 sinh | như trên | 15:52:26–15:52:32 |
| 3 | PR-A3-TC v1.0 (lô B3) | như trên | như trên + condition 21–30 | `raw_ai_output/2026-12-05_PR-A3-TC-B3_1.txt` | SRS, KB-03 | 10 sinh | như trên | 15:52:32–15:52:39 |
| 4 | PR-A3-TC v1.0 (lô B4) | như trên | như trên + condition 31–40 | `raw_ai_output/2026-12-05_PR-A3-TC-B4_1.txt` | SRS, KB-03, Lab Guide 1.6 | 10 sinh | như trên | 15:52:39–15:52:43 |
| 5 | (hội thoại, không có ID) | Trợ lý AI Claude | 40 TC ứng viên + SRS/KB + quy tắc 1.3/1.4 | `reviewed/A3_review_worksheet.csv` (đề xuất) | SRS, KB, Lab Guide mục 3 | Đề xuất 28 giữ / 8 sửa nhỏ / 3 sửa lớn / 1 loại; học viên duyệt toàn bộ 2026-12-05 16:03 | – | 2026-12-05 16:03 |

Tổng 4 lô: 40 TC, 0 condition thiếu TC, 0 email ngoài `@example.com`.

## Prompt PR-A3-TC v1.0 (tóm tắt – nguyên văn trong `notebook/A3_tc_gen.py`)
Một TC cho mỗi condition (giữ condition_id, req_id); bước thao tác được trên Toolshop theo bảng ánh xạ; test data chỉ dữ liệu giả (`<tên>.<số>@example.com`, thẻ test, địa chỉ hư cấu); expected theo SRS/KB, không đoán hành vi Toolshop; REQ chưa có trên UAT ghi "Kiểm thử mức thiết kế"; trả JSON array.

## Phần AI sinh đã sửa (nếu có)
- Chi tiết từng TC: `A3_Review_Decision_Log.csv` và cột `review_status`/`note` trong `reviewed/T02_Test_Case.csv`.
- AI sinh 2 địa chỉ dùng tên phố có thật (TC-SF13-01, TC-SF13-02) → thay bằng địa chỉ hư cấu (ghi F3-006).
- AI chép lại một số ghi chú nội bộ của condition A2-3 ("GỢI Ý TRÙNG", "CỜ…", "Partial…") vào note TC → đã xóa khỏi bản review.
