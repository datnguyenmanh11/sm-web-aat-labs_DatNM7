# A5 – RCA worksheet (Baseline, cách làm cũ – không dùng AI)

# BUG-A5-03 – Remove (X) button does not remove the cart line

| Bước | Nội dung |
|---|---|
Triệu chứng | Bấm X đỏ ở một dòng: dòng vẫn còn, tổng không đổi, sessionStorage không đổi, không có request, không có lỗi console. Nút chỉ đổi màu khi bấm. |
| Môi trường | |with-bugs.practicesoftwaretesting.com (compared with practicesoftwaretesting.com)
| REQ liên quan | REQ-… |A5-03
| Tái hiện | x/y lần |5/5 lần
| So sánh bản chuẩn / SRS | Kỳ vọng: … / Thực tế: … |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-logic, High): nút X chưa được gắn sự kiện click.<br>**H2** (frontend-logic, Medium): hàm xóa có được gọi nhưng sai index hoặc id nên không tìm thấy dòng.<br>**H3** (frontend-template, Medium): thẻ `<a>` thiếu thuộc tính định danh hoặc tham số sản phẩm. |
 Bằng chứng cho / chống | **Ủng hộ H1:** template WB là `<a class="btn btn-danger"><i class="fa fa-remove">` **không có `(click)`**. STD có `(click)="delete(item.product_id)"`. Hàm `delete(id)` và `CartService.deleteItem(id)` vẫn tồn tại ở WB nhưng không được gọi (E-15).<br>**Chống H2:** sessionStorage không thay đổi chút nào (E-08). Hàm xóa chưa hề chạy, nên không có chuyện sai id. Thêm nữa `deleteItem` lọc theo `id != id`, đúng.<br>**Chống H3:** thiếu tham số không phải vấn đề, vì không có binding nào để truyền tham số.<br>**Chống S1:** sessionStorage không đổi, kể cả sau khi tải lại trang. |
| Kết luận (giữ / loại + lý do) | | Giữ lại vì người dùng bị thật
| Nguyên nhân gốc (mức có căn cứ) | |Template giỏ hàng của WB bỏ mất event binding `(click)="delete(item.id)"` trên nút X. Logic xóa có sẵn nhưng không được gọi. |
| Kỹ thuật dùng | |
| Hành động đề xuất | | Log bug lên hệ thống
| Prompt record | Không dùng AI (Baseline) | Không dùng AI, sử dụng bug cũ của A5-3 để thực hành
| Defect analysis time | Theo `RP/raw_time_log.csv` (A5) |




### 5 Whys (nếu dùng)
- Vì sao …? → …
