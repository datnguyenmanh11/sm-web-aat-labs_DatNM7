# A3-2 – Phản hồi comment mentor (fix comment)

Điểm đề xuất của mentor: **93/100**.
- Chất lượng TC: 25/30.
- Traceability: 18/20.
- Test data: 15/15.
- Review/acceptance: 20/20.
- GitHub Projects: 15/15.

Mentor rà soát tĩnh file ZIP, không chạy API; điểm là đề xuất để mentor/trainer chốt.

| # | Comment | Tiêu chí | Đã xử lý | Bằng chứng |
|---|---|---|---|---|
| C1 | "Field khác tên template nhưng có precondition/expected" | Chất lượng TC | Đổi tên và bổ sung cột theo đúng `08_Templates/T02_Test_Case.csv` (xem bảng đổi cột bên dưới) | `A3-2/reviewed/T02_Test_Case.csv` |
| C2 | "Cần chuẩn hóa coverage status theo mẫu, liên kết REQ/condition/TC" | Traceability | Chuyển sang cột `08_Templates/A3_Traceability_Matrix.csv`; thêm `coverage_status (Covered/Partial/Not covered)` với quy tắc ghi bên dưới; thêm 5 REQ chưa phủ (trước đây không có dòng) | `A3-2/A3_Traceability_Matrix.csv` |
| C3 | "Tiếp tục xác thực oracle Toolshop" | Test data | Đánh dấu trong cột `notes` của T02 các TC có oracle SRS khác hành vi Toolshop đã quan sát ở A4-3 và A7-3, kèm nguồn. Chưa chạy lại trên build mới (xem Hạn chế) | `A3-2/reviewed/T02_Test_Case.csv` (TC-SF03-02, TC-SF11-01, TC-SF14-01, TC-SF31-01) |
| – | (đồng bộ, không có comment) | Review/acceptance | Decision log đổi sang cột template `08_Templates/A3_Review_Decision_Log.csv`; **giữ nguyên số liệu**: 28 Keep, 8 Minor-edit, 3 Major-edit, 1 Reject; acceptance rate (28 + 8) / 40 = 90,0% | `A3-2/A3_Review_Decision_Log.csv` |

## C1 – Đổi cột T02 (nội dung từng TC giữ nguyên)
| Cũ | Template |
|---|---|
| `precondition` | `preconditions` |
| `expected` | `expected_result` |
| `ai_generated` | `ai_generated(Y/N)` |
| `review_status` (Kept / Edited (minor) / Edited (major)) | `review_decision(Keep/Minor-edit/Major-edit/Reject)` |
| `note` | `notes` |
| – | `raw_output_ref`: file raw output của lô sinh TC (B1–B4), xác định theo `condition_id` trong raw output |
| – | `accepted(Y/N)`: Y khi Keep hoặc Minor-edit (36 TC); N khi Major-edit (3 TC) |

Mình đã kiểm tra tự động: `review_decision` của 39 TC khớp 100% với decision log.

## C2 – Quy tắc `coverage_status` (tính theo REQ, ghi trên mọi dòng của REQ đó)
- **Covered:** REQ có ≥ 1 TC sau review truy về condition của REQ và thực thi được trên UAT, hoặc được phủ bằng logical TC API của A7-3 (REQ-API-01/03/04).
- **Partial:** có TC nhưng mới ở **mức thiết kế**, chưa thực thi được trên UAT. Trường hợp: REQ-SF-15, phí vận chuyển chưa có trên Toolshop.
- **Not covered:** không có TC.
  - REQ-SF-05, REQ-SF-07, REQ-SF-16: A2-3 có condition nhưng A3-2 không chọn. SF-05 và SF-16 là REQ mơ hồ theo A1-4 RV-02/RV-05.
  - REQ-NF-02: áp dụng như quy tắc test data, không có TC riêng.
  - REQ-NF-03: chưa có condition.
  - Các REQ này sẽ được bổ sung ở đồ án CP-1.

**Kết quả trên 29 REQ:** 23 Covered, 1 Partial, 5 Not covered. Mọi REQ ưu tiên Cao đều Covered.

**Cấu trúc file:**
- Mỗi dòng là một liên kết REQ → condition → TC → automation, tổng cộng 47 dòng (42 dòng cũ + 5 REQ chưa phủ).
- Mình đã kiểm tra: cả 39 TC đều có mặt trong trace.
- Cột `bug_id` cũ (A5-3) được chuyển vào `notes` ("Lỗi liên quan: BUG-A5-0x"), vì template không có cột này.

## Hạn chế
- Phần xác thực oracle (C3) dựa trên quan sát đã có ở A4-3 và A7-3, chưa chạy lại.
- Toolshop bản hiện tại đã đổi build: footer "Built 2026-12-22", so với 2026-12-14 lúc làm A3-2. Các oracle trên cần chạy lại trước khi dùng cho đồ án CP-1.
- `datetime` trong decision log chỉ có cửa sổ review (15:52–16:07, theo `a3_llm_calls.csv` và commit `bba6cb1`), không có giờ từng dòng. Lúc review không ghi giờ từng dòng, nên mình không điền bù.
