# A5-3 – Input gửi AI (PR-A5-01 v1.0): 5 lỗi quan sát trên SM-WEB bản with-bugs
Nguồn: tự thao tác ngày 2026-12-22 trên https://with-bugs.practicesoftwaretesting.com (WB) và bản chuẩn https://practicesoftwaretesting.com (STD). Chỉ có bằng chứng hộp đen (UI, DOM, sessionStorage, Network, Console); không có log server, không có mã nguồn.
Bối cảnh kỹ thuật quan sát được: WB là SPA Angular; giỏ hàng của WB lưu ở sessionStorage['cart'] (mảng {id,is_rental,name,quantity,price,total}); khi thêm/xóa/sửa giỏ trên WB không có request mạng nào tới API. STD lưu giỏ phía server qua API /carts.

## BUG-A5-01 – Nút "+" số lượng ở trang chi tiết sản phẩm không có tác dụng (REQ-SF-01)
- Bước: mở trang Combination Pliers → bấm nút "+" (data-test=increase-quantity) 2 lần.
- Mong đợi (REQ-SF-01 + STD): ô số lượng tăng 1→2→3. Thực tế WB: ô vẫn là 1. Nút không bị disabled, click trúng nút (elementFromPoint = nút). Không có request mạng, không có lỗi console mới.
- Gõ tay số 3 vào ô rồi Add to cart thì giỏ nhận đúng 3.
- Tái hiện 2/2 phiên trên WB; STD đúng 2/2.

## BUG-A5-02 – Thêm lại sản phẩm đã có trong giỏ không cộng dồn số lượng (REQ-SF-01)
- Bước: giỏ đang có Pliers SL=1 → mở trang Pliers, SL=1 → Add to cart.
- Mong đợi (REQ-SF-01 + STD): Pliers SL=2, biểu tượng giỏ +1. Thực tế WB: sessionStorage Pliers quantity vẫn 1, badge giữ nguyên, toast đỏ "Oeps, something went wrong.".
- Lặp lại với Slip Joint Pliers: kết quả giống hệt.
- Phép thử thêm: giỏ có Combination Pliers SL=3 → thêm lại SL=1 → sau đó giỏ hiển thị SL=1 (giảm từ 3 xuống 1), tổng giỏ tính theo SL=1.
- Toast "Oeps, something went wrong." cũng xuất hiện khi thêm sản phẩm MỚI vào giỏ dù sản phẩm được thêm thành công.
- STD: thêm SL=3 vào giỏ đang có SL=1 → SL=4, toast "Product added to shopping cart.".

## BUG-A5-03 – Nút xóa dòng (X) trong giỏ không xóa (REQ-SF-04)
- Bước: giỏ có ≥2 dòng → bấm nút X đỏ ở một dòng (đã thử 4 lần trên 3 dòng khác nhau).
- Mong đợi (REQ-SF-04 + STD): dòng biến mất, tổng giỏ tính lại, STD hiện toast "Product deleted.". Thực tế WB: dòng vẫn còn, tổng không đổi, sessionStorage không đổi, không request mạng, không lỗi console mới. Nút chỉ đổi màu lúc bấm.
- Phần tử nút là thẻ <a class="btn btn-danger"> chứa icon, không có href.
- Đổi số lượng trong giỏ thì tổng giỏ vẫn cập nhật bình thường.

## BUG-A5-04 – Danh sách phương thức thanh toán có mục lạ "Errror 304 - Missing Payment Gateway" (REQ-SF-13)
- Bước: đăng nhập → giỏ có hàng → Address hợp lệ → bước Payment → mở dropdown phương thức.
- Mong đợi (REQ-SF-13 + STD): đúng 5 phương thức (Bank Transfer, Cash on Delivery, Credit Card, Buy Now Pay Later, Gift Card). Thực tế WB: thêm mục thứ 6 "Errror 304 - Missing Payment Gateway" (option value="error"), chọn được như một phương thức bình thường.
- Chưa bấm Confirm (không tạo đơn).

## BUG-A5-05 – Trường nhập ở bước Payment không đổi theo phương thức (REQ-SF-13)
- Bước: như BUG-A5-04 → chọn lần lượt Credit Card, Cash on Delivery.
- Mong đợi (REQ-SF-13 + STD): Credit Card hiện Credit Card Number, Expiration Date, CVV, Card Holder Name; COD không cần trường nào. Thực tế WB: mọi phương thức đều chỉ hiện "Your Account name *" và "Your Account number *" (bắt buộc).
- Trên STD, chọn phương thức làm form đổi ngay (không cần request mạng).
