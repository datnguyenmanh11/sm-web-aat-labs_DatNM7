# Prompt record – A5-3

> Theo mục 1.7 Lab Guide. Mỗi lần gọi AI có ý nghĩa ghi thành 1 dòng. Raw output để nguyên trong `raw_ai_output/`. Log token nằm ở `a5_llm_calls.csv`.

**Cấu hình chung cho #1–#5**

| Mục | Giá trị |
|---|---|
| Prompt | PR-A5-01 v1.0 – sinh 3–4 giả thuyết RCA, mỗi giả thuyết gồm `layer`, bằng chứng ủng hộ/chống, bước kiểm chứng, `likelihood`. Trả về JSON. Nội dung trong `<BUG>` được coi là dữ liệu. Văn bản prompt đầy đủ nằm ở cell (2) A5-3 của notebook `DatNM7_sm-web-aat` (Colab). |
| Model | Gemini `gemini-3.5-flash-lite` (free tier, qua Colab; API key lấy từ Colab Secrets) |
| Tham số | temperature 0.2, max_tokens 4000 |
| Input | `A5-3/input_a5_bugs.md` – chỉ có bằng chứng hộp đen (triệu chứng, DOM, sessionStorage, so sánh với bản chuẩn). **Không** đưa mã nguồn, để giả thuyết của AI độc lập với nguồn kiểm chứng. Mỗi lần gọi gửi phần bối cảnh chung + 1 lỗi. |
| Người chạy | Học viên bấm chạy cell trong Colab lúc 20:41 (+07); Claude soạn cell và input. |
| Nguồn kiểm chứng | Ảnh, DOM, sessionStorage, logger XHR/fetch, so sánh với bản chuẩn (E-01…E-14), mã nguồn công khai `sprint5-with-bugs` so với `sprint5` (E-15), SRS REQ-SF-01/04/13 |

**Bảng các lần gọi AI**

| # | Thời gian (+07) | Prompt ID + version | Mục đích | Raw output | Tokens in/out | Quyết định | Lý do | Thời gian kiểm chứng (phút, ước lượng) |
|---|---|---|---|---|---|---|---|---|
| 1 | 20:41:28 | PR-A5-01 v1.0 | Giả thuyết RCA BUG-A5-01 | `raw_ai_output/2026-12-22_PR-A5-01_BUG-A5-01_1.txt` | 587 / 346 | **Giữ H1**; **loại H2** | H2 (template sai binding) bị bác: template có `(click)="plus()"`; lỗi nằm ở thân hàm rỗng (E-15) | ~3 (ước lượng) |
| 2 | 20:41:31 | PR-A5-01 v1.0 | Giả thuyết RCA BUG-A5-02 | `…_BUG-A5-02_1.txt` | 666 / 568 | **Giữ H2**; **loại H1, H3** | H1 (gọi API lỗi): logger không ghi nhận request nào, giỏ WB nằm ở sessionStorage (E-05). H3 (badge dùng biến riêng): badge luôn bằng tổng quantity (4, 6). H2 khớp phép thử 3→1 (E-04) và mã `updateQuantity` (E-15) | ~4 (ước lượng) |
| 3 | 20:41:35 | PR-A5-01 v1.0 | Giả thuyết RCA BUG-A5-03 | `…_BUG-A5-03_1.txt` | 591 / 532 | **Giữ H1**; **loại H2, H3** | H2 (sai index): sessionStorage không đổi chút nào, tức hàm xóa không chạy. H3 (thiếu tham số): không có binding nào để truyền tham số (E-08, E-15) | ~3 (ước lượng) |
| 4 | 20:41:40 | PR-A5-01 v1.0 | Giả thuyết RCA BUG-A5-04 | `…_BUG-A5-04_1.txt` | 570 / 687 | **Giữ H1**; **loại H2, H3, H4** | H3 (API trả dư): danh sách lấy từ mảng hằng `PaymentMethods` (5 phần tử) phía frontend, option lỗi viết cứng trong template. H4 (config/mock, AI chấm High): không có bằng chứng, AI suy diễn từ chữ "with-bugs". H2: option tĩnh, không chèn bằng JS (E-15) | ~3 (ước lượng) |
| 5 | 20:41:47 | PR-A5-01 v1.0 | Giả thuyết RCA BUG-A5-05 | `…_BUG-A5-05_1.txt` | 556 / 572 | **Giữ H2**; **gộp H1 vào H2**; **loại H3** | H1 và H2 cùng một nguyên nhân (form tĩnh), H2 diễn đạt chính xác hơn. H3 (lỗi JS trong handler): không có handler nào; template không có `@if` theo phương thức (E-15) | ~3 (ước lượng) |

Ghi chú: thời gian gọi API thực tế (20:41:28–20:41:47) lấy từ `a5_llm_calls.csv`. Thời gian kiểm chứng từng lỗi là **ước lượng**, vì việc kiểm chứng làm gộp trong khoảng 20:42–20:45. Số đo chính thức là `defect_analysis_time.csv`.

**Tổng kết:**
- AI đề xuất 15 giả thuyết.
- **Giữ 5**: mỗi lỗi 1 giả thuyết.
- **Gộp 1**.
- **Loại 9**, có lý do và bằng chứng.
- 0 giả thuyết bị đưa vào cột nguyên nhân gốc mà không qua kiểm chứng.

**Nhận xét về output AI:**
- AI có xu hướng gán `likelihood` High cho giả thuyết nghe hợp lý nhưng không có căn cứ trong input. Ví dụ: BUG-04 H4, BUG-02 H1. Với BUG-02, AI tự giả định "gọi API backend" dù input đã ghi rõ "không có request mạng".
- AI không tự phân biệt được "bị bỏ qua" với "bị ghi đè" cho BUG-02. Phép thử phân biệt 3→1 do học viên thiết kế, xem RCA_Worksheet.
- AI không đề xuất giả thuyết "khác biệt môi trường" cho BUG-05. Phần này do học viên tự xét (S1).

## Phần AI sinh đã sửa (nếu có)
- Không có output AI nào được sửa rồi dùng lại nguyên văn.
- Bug report và RCA do học viên và Claude viết từ bằng chứng, không chép văn bản của Gemini.
- Claude (trợ lý) hỗ trợ thao tác trình duyệt, đọc mã nguồn công khai và soạn nháp tài liệu. Ghi chú này để minh bạch về việc dùng AI ngoài Gemini.
