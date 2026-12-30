# A5-3 – Input gửi AI (PR-A5-01 v1.0): 5 lỗi quan sát trên SM-WEB bản with-bugs
Nguồn: tự thao tác ngày 2026-12-22 trên https://with-bugs.practicesoftwaretesting.com (WB) và bản chuẩn https://practicesoftwaretesting.com (STD). Chỉ có bằng chứng hộp đen (UI, DOM, sessionStorage, Network, Console); không có log server, không có mã nguồn.
Bối cảnh kỹ thuật quan sát được: WB là SPA Angular; giỏ hàng của WB lưu ở sessionStorage['cart'] (mảng {id,is_rental,name,quantity,price,total}); khi thêm/xóa/sửa giỏ trên WB không có request mạng nào tới API. STD lưu giỏ phía server qua API /carts.

## BUG-A5-03 – Nút xóa dòng (X) trong giỏ không xóa (REQ-SF-04)
- Bước: giỏ có ≥2 dòng → bấm nút X đỏ ở một dòng (đã thử 4 lần trên 3 dòng khác nhau).
- Mong đợi (REQ-SF-04 + STD): dòng biến mất, tổng giỏ tính lại, STD hiện toast "Product deleted.". Thực tế WB: dòng vẫn còn, tổng không đổi, sessionStorage không đổi, không request mạng, không lỗi console mới. Nút chỉ đổi màu lúc bấm.
- Phần tử nút là thẻ <a class="btn btn-danger"> chứa icon, không có href.
- Đổi số lượng trong giỏ thì tổng giỏ vẫn cập nhật bình thường.
