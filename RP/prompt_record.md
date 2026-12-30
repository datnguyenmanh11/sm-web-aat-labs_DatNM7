# Prompt record – RP (CR-01)

> Theo mục 1.7 Lab Guide. Baseline (bộ A) không dùng GenAI → không có dòng nào cho bộ A.
> Chạy thử workflow ở RP-2 và đo After bộ B ở RP-4 ghi tại đây; raw output nguyên văn trong `raw_ai_output/`.

| # | Ngày giờ (+07) | Prompt ID + version | Giai đoạn (RP-2 thử / RP-4 After) | Mục đích | Model + tham số | Input (nguồn, version) | Raw output (file) | Nguồn kiểm chứng | Quyết định giữ/sửa/loại | Thời gian (phút) |
|---|---|---|---|---|---|---|---|---|---|---|
| T1 | 2026-12-30 15:36 | PR-RP-B1 v0.1 | RP-2 thử | Chạy thử B1 | gemini-3.5-flash-lite, temperature 0.2 (1360 in / 1655 out token) | 12 REQ A1-4 + KB-02 (lab cũ, không dùng KB-06) | `raw_ai_output/2026-12-30_trial_PR-RP-B1_1.txt` | SRS, KB-02, kết quả lab cũ | 9 Q✓ – giữ prompt | <1 |
| T2 | 2026-12-30 15:36 | PR-RP-B2 v0.1 | RP-2 thử | Chạy thử B2 | gemini-3.5-flash-lite, temperature 0.2 (1766 in / 6677 out token) | 12 REQ A1-4 + KB-02 + câu hỏi mở A1-4 (lab cũ, không dùng KB-06) | `raw_ai_output/2026-12-30_trial_PR-RP-B2_1.txt` | SRS, KB-02, kết quả lab cũ | 55 condition; 6 trích dẫn ghép ô → sửa prompt | <1 |
| T3 | 2026-12-30 15:36 | PR-RP-B3 v0.1 | RP-2 thử | Chạy thử B3 | gemini-3.5-flash-lite, temperature 0.2 (3871 in / 1730 out token) | 16 condition A2-3 + MAP (lab cũ, không dùng KB-06) | `raw_ai_output/2026-12-30_trial_PR-RP-B3_1.txt` | SRS, KB-02, kết quả lab cũ | 8 TC; không gộp data-driven, 1 oracle "hoặc" → sửa prompt | <1 |
| T4 | 2026-12-30 15:37 | PR-RP-B4 v0.1 | RP-2 thử | Chạy thử B4 | gemini-3.5-flash-lite, temperature 0.2 (4017 in / 389 out token) | TC-SF04-01 + POM A4-3 (lab cũ, không dùng KB-06) | `raw_ai_output/2026-12-30_trial_PR-RP-B4_1.txt` | SRS, KB-02, kết quả lab cũ | spec đúng mẫu; assertion tổng giỏ yếu → sửa prompt, chạy CI | <1 |
| T5 | 2026-12-30 15:37 | PR-RP-B5 v0.1 | RP-2 thử | Chạy thử B5 | gemini-3.5-flash-lite, temperature 0.2 (615 in / 641 out token) | BUG-A5-03 A5-3 (lab cũ, không dùng KB-06) | `raw_ai_output/2026-12-30_trial_PR-RP-B5_1.txt` | SRS, KB-02, kết quả lab cũ | 3 giả thuyết (H1 đúng); JSON lỗi escape → sửa prompt | <1 |
