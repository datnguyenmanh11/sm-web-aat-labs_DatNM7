# A5-3 – RCA Worksheet (SM-WEB with-bugs, Giỏ hàng & Checkout)

**Môi trường:**
- WB: bản có lỗi https://with-bugs.practicesoftwaretesting.com (v5.0 with bugs).
- STD: bản chuẩn https://practicesoftwaretesting.com.
- Thao tác ngày 2026-12-22, trong trình duyệt tích hợp.
- Tài khoản test do học viên tự đăng nhập.
- Dữ liệu nhập ở bước Address/Payment đều là dữ liệu giả ("12 Test Street, Testville"). Không bấm Confirm và không tạo đơn.

**Nguồn bằng chứng:**
- Ảnh chụp màn hình.
- Giá trị đọc từ DOM và `sessionStorage['cart']`.
- Logger XHR/fetch cài tạm trong trang.
- So sánh cùng thao tác với STD.
- Mã nguồn công khai của Toolshop: `sprint5-with-bugs/UI` (bản WB) so với `sprint5/UI` (bản STD), commit `c78f7ed`, trích ở `evidence/E-15.txt`.

> **Giới hạn của mã nguồn:** mình chỉ đối chiếu với hành vi quan sát được, không diff bundle đang chạy. Vì vậy kết luận được ghi là "nguyên nhân gốc có căn cứ", không phải "đã xác nhận bằng log server".

**AI:**
- Prompt PR-A5-01 v1.0, Gemini `gemini-3.5-flash-lite`, temperature 0.2, chạy trên Colab.
- Input gửi AI chỉ có bằng chứng hộp đen, không có mã nguồn: xem `A5-3/input_a5_bugs.md`.
- Raw output nằm trong `raw_ai_output/`. Quyết định giữ/loại ghi trong `prompt_record.md`.

**Kỹ thuật dùng:**
- So sánh môi trường WB và STD cho cả 5 lỗi.
- Phép thử phân biệt giả thuyết cho BUG-A5-02.
- 5 Whys cho BUG-A5-02 và BUG-A5-05.

---

## BUG-A5-01 – Nút "+" số lượng ở trang chi tiết sản phẩm không có tác dụng
| Bước | Nội dung |
|---|---|
| Triệu chứng | Trên trang Combination Pliers, bấm "+" 2 lần thì ô số lượng vẫn là 1. Nút không bị disabled, click trúng nút (`elementFromPoint` trả về đúng nút), không có request mạng, không có lỗi console mới. Gõ tay số 3 thì vẫn thêm được đúng 3. |
| Tái hiện | WB 2/2 phiên (20:16; 20:32 sau khi đăng nhập). STD đúng 2/2: ô thành 2, rồi 3. |
| So sánh STD / SRS | REQ-SF-01: khách chọn được số lượng N. STD tăng đúng (E-02). |
| Kỹ thuật dùng | So sánh cùng thao tác WB/STD; kiểm tra hộp đen (click trúng nút, không request, không lỗi console); đối chiếu mã nguồn E-15. |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-logic, High): hàm xử lý click của nút "+" không chạy hoặc có lỗi logic.<br>**H2** (frontend-template, Medium): binding `(click)` trên nút "+" khai báo sai trong template. |
| Giả thuyết tự đề xuất | **S1:** ô số lượng không re-render (lỗi change detection), dù giá trị trong model đã tăng. |
| Bằng chứng cho / chống | Ủng hộ H1: template WB có `(click)="plus()"` nhưng thân hàm `plus()` và `minus()` rỗng (E-15). STD tăng `quantity` có giới hạn MAX.<br>Chống H2: binding `(click)="plus()"` có mặt và đúng cú pháp (E-15, dòng 68–69).<br>Chống S1: lúc 20:32 bấm "+" 2 lần rồi Add to cart thì dòng Combination Pliers nhận quantity 1, không phải 3 (E-01, E-04, E-05). Nghĩa là model `quantity` vẫn = 1, không chỉ là lỗi hiển thị. |
| Kết luận | **Giữ H1. Loại H2** (binding có tồn tại, lỗi nằm trong thân hàm). **Loại S1** (model không đổi, không phải chỉ lỗi hiển thị). |
| Nguyên nhân gốc (mức có căn cứ) | Hàm `plus()` của `ProductDetailComponent` bản WB không có lệnh tăng `quantity`. Hàm `minus()` rỗng y hệt, nên nút "–" nhiều khả năng cũng lỗi. Mình mới thấy điều này qua mã nguồn, **chưa kiểm hộp đen** → ghi Open Question cho Dev. |
| Hành động | Bug report `bug_reports/BUG-A5-01.md` (Minor / P2, REQ-SF-01).<br>Đề xuất test UI: bấm "+" N lần thì quantity = 1+N (tối đa MAX); bấm "–" không xuống dưới 1.<br>Bổ sung vào suite A4-3, vì TC-SF01-01 hiện dùng `fill()` nên không bắt được lỗi này. |
| Prompt record | #1 (`raw_ai_output/2026-12-22_PR-A5-01_BUG-A5-01_1.txt`) |
| Defect analysis time | 20:16 → 20:45 = **29 phút** (`defect_analysis_time.csv`) |

## BUG-A5-02 – Thêm lại sản phẩm đã có trong giỏ ghi đè số lượng thay vì cộng dồn
| Bước | Nội dung |
|---|---|
| Triệu chứng | Giỏ có Pliers SL=1, thêm Pliers SL=1 thì giỏ vẫn SL=1, badge không đổi, và hiện toast đỏ "Oeps, something went wrong.". |
| Tái hiện | WB 3/3: Pliers 20:21, Slip Joint Pliers 20:24, Combination Pliers 20:32. STD đúng 2/2: cộng dồn thành 4 và hiện toast "Product added to shopping cart." (E-05, E-06). |
| So sánh STD / SRS | REQ-SF-01: giỏ phải có **thêm** N đơn vị. |
| Kỹ thuật dùng | So sánh WB/STD; phép thử phân biệt giả thuyết (thêm lại với SL khác nhau, E-04/E-05); 5 Whys; đối chiếu mã nguồn E-15. |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-logic, High): hàm "Add to cart" gọi API cập nhật lỗi nên ném ngoại lệ, dẫn tới toast đỏ.<br>**H2** (client-storage, High): logic trên `sessionStorage['cart']` ghi đè `quantity = new` thay vì `old + new`.<br>**H3** (frontend-template, Medium): badge lấy từ một biến đếm riêng, không tính từ giỏ. |
| Giả thuyết tự đề xuất | **S1:** lần thêm thứ hai bị bỏ qua (code coi trùng sản phẩm là lỗi nên không ghi gì).<br>**S2:** toast "Oeps" là thông báo sai, hiện ra bất kể kết quả. |
| Bằng chứng cho / chống | **Phép thử phân biệt S1 với H2:** giỏ có Combination Pliers SL=3, thêm SL=1 thì giỏ còn **SL=1**, tổng $83.74 (E-04, E-05). Nếu bị bỏ qua (S1) thì phải còn 3, nên **S1 bị bác bỏ và H2 được ủng hộ**.<br>Mã nguồn: `addItem()` gặp id đã có thì gọi `updateQuantity(id, item.quantity)`, hàm này **gán** `item.quantity = quantity` (E-15).<br>**Chống H1:** logger XHR/fetch không ghi nhận request nào khi Add to cart (E-05); giỏ WB chỉ nằm ở sessionStorage; không có ngoại lệ trong console.<br>**Chống H3:** badge luôn bằng tổng `quantity` trong sessionStorage (4 = 3+1; 6 khi có 4 dòng với 3+1+1+1). Badge "không đổi" chỉ vì dữ liệu không đổi.<br>**Ủng hộ S2:** toast "Oeps" cũng hiện khi thêm sản phẩm **mới** và thêm thành công (E-16; Bolt Cutters; Slip Joint lần đầu). Mã nguồn `addToCart()` gọi `toastService.show('Oeps, something went wrong.')` ngay sau `addItem()`, không có điều kiện (E-15). |
| Kết luận | **Giữ H2.** **Loại H1** (không có request mạng nào). **Loại H3** (badge khớp dữ liệu). **Loại S1** bằng phép thử 3→1.<br>Giữ S2 như nguyên nhân phụ của triệu chứng toast; ghi trong cùng report và hỏi Dev Lead có tách thành bug riêng không. |
| 5 Whys | Vì sao SL sai? Vì quantity bị gán lại bằng giá trị mới.<br>Vì sao bị gán? Vì nhánh "đã có trong giỏ" gọi `updateQuantity`, hàm dùng cho ô sửa số lượng ở giỏ (ngữ nghĩa *replace*).<br>Vì sao dùng nhầm hàm? Vì không có hàm *increment* riêng.<br>Vì sao không bị bắt? Vì test hiện có (TC-SF01-01 ở A4-3) chỉ thêm sản phẩm một lần. |
| Nguyên nhân gốc (mức có căn cứ) | `CartService.addItem()` ở WB dùng ngữ nghĩa *replace* (`updateQuantity`) cho sản phẩm đã có, thay vì *increment*. Nguyên nhân phụ: `addToCart()` luôn hiện toast lỗi sau khi thêm thành công. |
| Hành động | Bug report `bug_reports/BUG-A5-02.md` (Major / P1, REQ-SF-01).<br>Đề xuất test UI: thêm cùng sản phẩm 2 lần với SL a và b thì giỏ = a+b và hiện toast thành công. |
| Prompt record | #2 |
| Defect analysis time | 20:21 → 20:45 = **24 phút** |

## BUG-A5-03 – Nút xóa dòng (X) trong giỏ không xóa
| Bước | Nội dung |
|---|---|
| Triệu chứng | Bấm X đỏ ở một dòng: dòng vẫn còn, tổng không đổi, sessionStorage không đổi, không có request, không có lỗi console. Nút chỉ đổi màu khi bấm. |
| Tái hiện | WB 2/2 phiên: 20:22 (4 lần bấm trên 2 dòng) và 20:32 (dòng Slip Joint Pliers, E-07). STD: hiện toast "Product deleted." và dòng mất (E-08). |
| So sánh STD / SRS | REQ-SF-04: xóa dòng thì tổng tính lại. |
| Kỹ thuật dùng | So sánh WB/STD; theo dõi sessionStorage và request khi bấm X (E-08); đối chiếu mã nguồn E-15. |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-logic, High): nút X chưa được gắn sự kiện click.<br>**H2** (frontend-logic, Medium): hàm xóa có được gọi nhưng sai index hoặc id nên không tìm thấy dòng.<br>**H3** (frontend-template, Medium): thẻ `<a>` thiếu thuộc tính định danh hoặc tham số sản phẩm. |
| Giả thuyết tự đề xuất | **S1:** xóa thành công trong storage nhưng UI không refresh. |
| Bằng chứng cho / chống | **Ủng hộ H1:** template WB là `<a class="btn btn-danger"><i class="fa fa-remove">` **không có `(click)`**. STD có `(click)="delete(item.product_id)"`. Hàm `delete(id)` và `CartService.deleteItem(id)` vẫn tồn tại ở WB nhưng không được gọi (E-15).<br>**Chống H2:** sessionStorage không thay đổi chút nào (E-08). Hàm xóa chưa hề chạy, nên không có chuyện sai id. Thêm nữa `deleteItem` lọc theo `id != id`, đúng.<br>**Chống H3:** thiếu tham số không phải vấn đề, vì không có binding nào để truyền tham số.<br>**Chống S1:** sessionStorage không đổi, kể cả sau khi tải lại trang. |
| Kết luận | **Giữ H1. Loại H2, H3, S1** (lý do ở dòng trên). |
| Nguyên nhân gốc (mức có căn cứ) | Template giỏ hàng của WB bỏ mất event binding `(click)="delete(item.id)"` trên nút X. Logic xóa có sẵn nhưng không được gọi. |
| Hành động | Bug report `bug_reports/BUG-A5-03.md` (Major / P1, REQ-SF-04).<br>Đề xuất test UI: xóa 1 dòng thì số dòng giảm 1 và tổng giảm đúng bằng thành tiền dòng (bổ sung assert vào TC-SF04-02 của A4-3). |
| Prompt record | #3 |
| Defect analysis time | 20:22 → 20:45 = **23 phút** |

## BUG-A5-04 – Danh sách phương thức thanh toán có mục lạ "Errror 304 - Missing Payment Gateway"
| Bước | Nội dung |
|---|---|
| Triệu chứng | Ở bước Payment, dropdown có 6 mục. Mục thứ 6 là "Errror 304 - Missing Payment Gateway" (`value="error"`) và chọn được như một phương thức bình thường. |
| Tái hiện | WB 2/2: 20:30 và 20:31 (E-09, E-10). STD có đúng 5 mục (E-10). Không bấm Confirm. |
| So sánh STD / SRS | REQ-SF-13 quy định đúng 5 phương thức. |
| Kỹ thuật dùng | So sánh danh sách phương thức WB/STD (E-10) với SRS; đối chiếu mã nguồn E-15. |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-template, High): option bị viết cứng trong template.<br>**H2** (frontend-logic, Medium): JS chèn thêm option giả lập lỗi.<br>**H3** (backend-API, Medium): API danh mục thanh toán trả dư một bản ghi lỗi.<br>**H4** (config-build, High): build with-bugs dùng file cấu hình hoặc mock data riêng. |
| Giả thuyết tự đề xuất | — (không thêm) |
| Bằng chứng cho / chống | **Ủng hộ H1:** template WB có dòng `<option value="error">Errror 304 - Missing Payment Gateway</option>` nằm **ngoài** vòng `@for` của `PaymentMethods`. Mảng `PaymentMethods` trong component có đúng 5 phần tử (E-15).<br>**Chống H3:** danh sách lấy từ mảng hằng phía frontend, không lấy từ API. Phần còn lại của luồng giỏ WB cũng không gọi API (E-05). Mình **không đọc được Network** ở bước Payment, vì trình duyệt chặn công cụ sau khi đăng nhập; giới hạn này đã ghi lại.<br>**Chống H2:** option nằm tĩnh trong template, không có JS chèn động.<br>**Chống H4:** không có file cấu hình hay mock nào. WB là một nhánh mã nguồn riêng (`sprint5-with-bugs`), và lỗi nằm thẳng trong template. |
| Kết luận | **Giữ H1. Loại H2, H3, H4.** Lưu ý H4 được AI chấm High chỉ dựa vào tên "with-bugs", không có bằng chứng; đây là ví dụ AI suy diễn từ ngữ cảnh. |
| Nguyên nhân gốc (mức có căn cứ) | Option lỗi được viết cứng trong template bước Payment, ngoài danh sách `PaymentMethods`. Chưa rõ chọn mục này rồi Confirm thì backend xử lý ra sao (chưa thử, vì đó là thao tác gửi đơn) → Open Question. |
| Hành động | Bug report `bug_reports/BUG-A5-04.md` (Minor / P2, REQ-SF-13).<br>Đề xuất test UI: các option của `payment-method` bằng đúng 5 phương thức theo SRS. |
| Prompt record | #4 |
| Defect analysis time | 20:30 → 20:45 = **15 phút** |

## BUG-A5-05 – Trường nhập ở bước Payment không đổi theo phương thức
| Bước | Nội dung |
|---|---|
| Triệu chứng | Chọn Credit Card, Cash on Delivery hay mục lỗi thì form đều chỉ có "Your Account name \*" và "Your Account number \*" (bắt buộc). |
| Tái hiện | WB 3/3 lần chọn: Credit Card, COD, mục lỗi, lúc 20:30–20:31 (E-11, E-12, E-14). STD đúng: Credit Card hiện 4 trường thẻ (E-13), COD không có trường nào. |
| So sánh STD / SRS | REQ-SF-13: mỗi phương thức hiện đúng trường của nó (SRS mục 3.3). |
| Kỹ thuật dùng | So sánh trường nhập theo từng phương thức WB/STD (E-14); 5 Whys; đối chiếu mã nguồn E-15. |
| Giả thuyết AI (PR-A5-01) | **H1** (frontend-logic, High): form dùng chung một bộ trường, không lắng nghe thay đổi phương thức.<br>**H2** (frontend-template, High): template là form tĩnh, không có khối điều kiện theo phương thức.<br>**H3** (frontend-logic, Medium): handler change bị thiếu hoặc lỗi JS nên UI không cập nhật. |
| Giả thuyết tự đề xuất | **S1:** khác biệt phiên bản (WB dựng từ một sprint cũ chỉ có Account name/number), nên đây là khác biệt môi trường chứ không phải lỗi. |
| Bằng chứng cho / chống | **Ủng hộ H2:** template WB chỉ có `account_name` và `account_number`, không có `@if (payment_method === …)`. STD có các khối `@if (cusPayment.get('payment_method')?.value === 'bank-transfer')` và tương tự cho từng phương thức (E-15).<br>**H1 trùng H2** ở mức nguyên nhân; diễn đạt của H2 chính xác hơn.<br>**Chống H3:** không có handler nào để lỗi; form phản ứng đúng với validate bắt buộc. Console không đọc được vì bị chặn sau đăng nhập, nên phần này chỉ dựa vào mã nguồn.<br>**Về S1:** dù là phiên bản cũ, WB tự ghi là "v5.0" và luồng này vi phạm REQ-SF-13. Theo mục Lỗi thường gặp của lab, khác biệt môi trường chỉ được loại khi không vi phạm REQ. Ở đây có vi phạm, nên **giữ là defect** và ghi chú phần S1 vào RCA. |
| Kết luận | **Giữ H2** (gộp H1 vào). **Loại H3.** **S1 không đủ để hạ thành Open Question**, vì có vi phạm REQ. |
| 5 Whys | Vì sao khách không nhập được thẻ? Vì form không có trường thẻ.<br>Vì sao? Vì template không render theo phương thức.<br>Vì sao? Vì bản WB thiếu các khối điều kiện mà STD có.<br>Vì sao không bị chặn khi release? Vì chưa có test kiểm trường theo từng phương thức. TC-SF13-01/02 của A4-3 chỉ chạy trên STD. |
| Nguyên nhân gốc (mức có căn cứ) | Template bước Payment của WB dùng một bộ trường cố định (account name/number) cho mọi phương thức. Không có render có điều kiện theo `payment_method`. |
| Hành động | Bug report `bug_reports/BUG-A5-05.md` (Major / P1, REQ-SF-13).<br>Đề xuất chạy TC-SF13-01/02 (A4-3) trên WB như một regression check. |
| Prompt record | #5 |
| Defect analysis time | 20:30 → 20:45 = **15 phút** |

---

## Tổng hợp giả thuyết AI
**Tổng cộng 15 giả thuyết AI** (2 + 3 + 3 + 4 + 3):
- **Giữ 5:** mỗi lỗi giữ đúng 1 giả thuyết (BUG-02 H2, BUG-01 H1, BUG-03 H1, BUG-04 H1, BUG-05 H2).
- **Gộp 1:** BUG-05 H1 trùng nguyên nhân với H2.
- **Loại 9.**

Giả thuyết AI sai đáng chú ý:
- **BUG-02 H1 (gọi API lỗi):** loại, vì logger không ghi nhận request nào.
- **BUG-04 H4 (config/mock):** AI chấm High nhưng không có bằng chứng.
- **BUG-03 H2 (sai index):** loại, vì sessionStorage không đổi.

**Giả thuyết tự đề xuất:** 5 (S1 của BUG-01, BUG-02, BUG-03, BUG-05 và S2 của BUG-02).
- Giữ S2 của BUG-02.
- Loại S1 của BUG-01, BUG-02, BUG-03.
- S1 của BUG-05 (khác biệt môi trường) được xét nhưng không dùng để hạ lỗi, vì luồng vi phạm REQ-SF-13.

## Các quan sát khác chưa phân tích (không nằm trong 5 lỗi)
- Ở giỏ, cột thành tiền dòng hiển thị "$00.00" dù tổng giỏ đúng (E-17). Lỗi này trùng ví dụ mẫu trong Lab Guide, nên không chọn.
- Header cột nút xóa ghi "Total".
- Nút bước Address không có nhãn.
- Lỗi chính tả "Blliling Adress", "Contakt", "Reltded products".
- Menu "Home" trỏ tới `#/contact`.
- Nút "Add to favourites" đè lên nút "Add to cart".

Các quan sát này được liệt kê trong Test Summary mục 4.
