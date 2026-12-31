# A4 – Script regression thêm vào giỏ + checkout (Baseline)

> **Đổi cách làm:** mentor Loandtt1 cho phép dùng AI ở A4 (HV chưa có kỹ năng automation) – trợ lý Claude viết và sửa script, HV bấm giờ (`RP/kickoff.md` mục 11, 2026-12-31). A4 vì vậy không phải "cách làm cũ".

- Script: `tests/rp/A4_regression.spec.ts` – theo SRS REQ-SF-01, 03, 10, 11, 12 (thêm N = 3 vào giỏ → checkout 4 bước → đủ trường địa chỉ), kết thúc đặt hàng thành công (#order-confirmation + số INV).
- Tái sử dụng (ghi nguồn): `pages/ProductPage.ts`, `pages/CheckoutPage.ts` (fillBillingAddress + chờ postcode lookup), `ADDRESS`/`PRODUCT` trong `tests/fixtures.ts` (A4-3). Không dùng fixture `cartWithProduct` (dựa vào data-test chỉ có ở bản hiện tại).
- Tài khoản: demo công khai `customer2@practicesoftwaretesting.com` (README Toolshop, seed DB Docker trên runner) – không phải tài khoản thật.
- Lần chạy CI (Actions → rp-two-versions → spec `tests/rp/A4_regression.spec.ts`):

| Run (link) | Commit | R0-v4 | R1-current | Retries | Ghi chú |
|---|---|---|---|---|---|
| [52928767277](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52928767277) | 6fb11cc | ✅ pass | ❌ fail | 0 | Bản hiện tại không ra #order-confirmation sau Confirm lần 2 |
| [52929083805](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52929083805) | 421754e | ✅ pass | ❌ fail | 0 | Đổi chờ `payment-success-message` – vẫn fail |
| [52929356039](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52929356039) | 381cc98 | ✅ pass | ❌ fail | 0 | Thêm kiểm POST /invoices → lộ nguyên nhân: **422** "The billing_country does not match the entered address. The city does not belong to the selected country." |
| [52930015928](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52930015928) | 713eee4 | ✅ pass (2.0s) | ✅ pass (4.4s) | 0 | Giữ city/state do postcode lookup điền ở bản hiện tại |
| [52940342191](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52940342191) | 00643f5 | ✅ pass | ✅ pass | 0 | **Kết quả cuối** – sau khi đổi comment/tên test sang REQ-SF-xx (logic không đổi) |

- Khác biệt v4 ↔ bản hiện tại xử lý trong script (đọc mã nguồn công khai testsmith-io/practice-software-testing sprint4/ vs sprint5/):
  - Giỏ v4 không có data-test trên dòng (product-title, product-quantity, line-price, cart-total) → định vị bằng role `row` / `spinbutton` (đây cũng là lý do fixture `cartWithProduct` của A4-3 fail trên v4 – trial #6, #15).
  - Bước 2 v4 chỉ có đăng nhập (không có guest) → cả 2 bản dùng đăng nhập.
  - Bước 3 v4: `address`, `city`, `state`, `country` (ô chữ), `postcode`; bản hiện tại: country (select), postal_code, house_number, street, city, state – và API kiểm city/state khớp tra mã bưu chính (Rule `AddressMatchesCountry`).
  - Bước 4 v4: mọi phương thức bắt buộc `account-name` + `account-number` → Bank Transfer; bản hiện tại → Cash on Delivery. Thông báo thành công: v4 `.alert-success`, bản hiện tại `data-test="payment-success-message"`.
- Phát hiện phụ: địa chỉ hư cấu `ADDRESS` (city/state) của A4-3 không đặt hàng được trên bản hiện tại (422) – A4-3 không bị ảnh hưởng vì chưa có test đặt hàng tới cùng.
- 2026-12-31 16:27: đổi comment/tên test từ TC-28/40/43 (A3 lần 1, đã hủy) sang REQ-SF-xx; logic không đổi – chạy lại CI xác nhận (dòng cuối bảng).
