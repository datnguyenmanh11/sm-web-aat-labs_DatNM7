# Prompt record – A4-3 – DatNM7

> Theo mục 1.7 Lab Guide. Code Playwright do trợ lý AI (Claude) gợi ý trong hội thoại, theo mẫu starter `aat-playwright-starter` (U08). Bản nháp đầu (trước CI) lưu nguyên trong `raw_ai_output/2026-12-05_PR-A4-CODE_1.tgz`. Học viên review và duyệt từng đoạn trước khi commit.

| # | Prompt ID + version | Model + tham số (temperature, top_p, max_tokens) | Input (nguồn) | Raw output (đường dẫn) | Nguồn kiểm chứng (SRS/KB/Swagger/UAT) | Quyết định giữ/sửa/loại | Lý do | Thời gian |
|---|---|---|---|---|---|---|---|---|
| 1 | (hội thoại) "Khảo sát Toolshop, chọn 10 TC Cao từ A3-2 chạy được trên UAT" | Trợ lý AI Claude (Opus 5.5) qua trình duyệt | `A3-2/reviewed/T02_Test_Case.csv`; Toolshop v5.0 bản chuẩn (DOM, data-test) | – (ghi kết quả khảo sát trong `flaky_notes.md` mục "Khảo sát UAT") | Toolshop UAT, SRS | Chọn 10 TC; loại các TC có expected SRS lệch UAT | Xem mục "TC không chọn" | 2026-12-05 16:39–16:45 |
| 2 | PR-A4-CODE v1.0 "Mở rộng ProductPage/CheckoutPage, fixture, 10 test theo mẫu starter, tên test bắt đầu TC ID, không waitForTimeout" | Trợ lý AI Claude (Opus 5.5) | Starter U08 (`pages/`, `tests/ui/cart.spec.ts`, `playwright.config.ts`), kết quả khảo sát #1 | `raw_ai_output/2026-12-05_PR-A4-CODE_1.tgz` | Toolshop UAT (data-test), SRS REQ-SF-01/02/04/12/13/22 | Giữ, có sửa (xem dưới) | – | 2026-12-05 16:45–16:48 |

## Phần AI sinh đã sửa (nếu có)
- **Expected so với UAT:** bản nháp ban đầu định đưa TC-SF03-xx (giới hạn 1–10) và TC-SF10-01 (chặn SL=11) vào suite. Khảo sát UAT: ô số lượng có `max="99"`, không chặn 11 → expected SRS sẽ fail trên bản chuẩn → **loại khỏi suite tự động**, giữ là Open Question RV-01 (không dùng `test.fail`/skip để che).
- **TC-SF14-01 (tạo hóa đơn):** guest checkout của Toolshop chỉ hiện "Payment was successful", không hiện mã hóa đơn → không đưa vào 10 TC (cần tài khoản đăng nhập; để lại cho đồ án).
- **TC-SF11-01:** Toolshop cho guest checkout, khác REQ-SF-11 (README starter mục 6) → không tự động hóa.
- `toHaveCount(0)` cho các trường thanh toán của phương thức khác → đổi sang `toBeHidden()` (đúng cả khi phần tử có trong DOM nhưng ẩn).
- Bỏ `test.describe` để **tên test** bắt đầu đúng bằng TC ID (yêu cầu truy vết A4-3).
- `playwright.config.ts` của starter dùng `process.env.BASE_URL ?? …`: trong GitHub Actions, `vars.BASE_URL` chưa đặt sẽ là chuỗi rỗng → `??` không lấy giá trị mặc định → sửa thành `||` (cả API_URL).
- Nút xóa dòng giỏ hàng không có `data-test`/role/aria → AI đề xuất `nth-child`; sửa thành `a.btn-danger` **trong phạm vi dòng của sản phẩm** (lọc theo `data-test=product-title`), ghi nhận là ngoại lệ locator.
- Cập nhật số lượng trong giỏ chỉ chạy khi input mất focus (sự kiện change) → thêm `blur()` + chờ toast "Product quantity updated." (web-first, không sleep).
- `stability-10x.yml` của starter lỗi cú pháp YAML (dòng 31: `with: { name: results-run-${{ matrix.run }}, … }` – flow mapping không chứa được `${{ }}`), GitHub báo "Invalid workflow file" ở lần push 7b67372 → chuyển sang dạng block mapping.
