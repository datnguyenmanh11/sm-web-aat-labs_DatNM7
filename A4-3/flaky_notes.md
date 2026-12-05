# A4-3 – Ghi chú flaky

**Môi trường:** CI GitHub Actions, workflow `stability-10x.yml` (10 lần chạy toàn suite `--project=ui`, `PW_RETRIES=0`), Toolshop **local Docker sprint5** dựng trên runner (`scripts/ci/start-toolshop.sh`, `BASE_URL=http://localhost:4200`). Toolshop hosted `practicesoftwaretesting.com` chặn runner bằng Cloudflare (HTTP 403 "Just a moment…") nên không dùng được trong CI; hành vi các TC đã khảo sát tay trên bản hosted v5.0 trước khi viết test.

| Run | Test fail | Nguyên nhân | Cách sửa (không retry/skip) | Commit |
|---|---|---|---|---|
| CI 47506334986 (lần đầu, hosted) | 10/10 test UI | Môi trường: Cloudflare chặn runner, trang chủ không có sản phẩm | Dựng Toolshop Docker trên runner; thay image `web` (chỉ có bản ARM) bằng `nginx:alpine` + `vhost.conf` | `4fede27` |
| Chẩn đoán 47509399845 | TC-SF12-01 | Postcode lookup tự điền lại Street sau khi test để trống | Điền đủ địa chỉ rồi mới xóa trường cần kiểm tra (chưa đủ – xem dòng dưới) | `4fede27` |
| Stability lần 1 – 47509798435, lần 3, 4, 9 | TC-SF12-02 | City bị lookup (`GET /postcode-lookup`, debounce 300 ms, có thể bắn 2 lần) ghi đè **sau** khi test xóa → `toHaveValue('')` thấy "Lake Othomouth" | `CheckoutPage.waitForPostcodeLookupSettled()`: theo dõi request `/postcode-lookup`, `expect.poll` tới khi không còn request và yên ≥ 500 ms; chỉ điền street/city/state sau đó | `cc3c118` |
| Stability lần 1 – 47509798435, lần 5 | TC-SF12-01 | Như trên, ghi đè Street ("Selina Via") | Như trên | `cc3c118` |
| Stability lần 2 – 47525202351, lần 1–10 | – | – | – | `cc3c118` |

Lần 1 (`4fede27`): 6/10 → **không đạt** ngưỡng 9/10, đã tìm nguyên nhân gốc trong mã nguồn Toolshop (`checkout/address/address.component.ts`) và sửa.

Kết quả: **10/10** lần chạy toàn suite đúng expected (retries = 0) – https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/47525202351 (commit `cc3c118`).

## Khảo sát UAT (Toolshop hosted v5.0, 05/12/2026) – lý do chọn/không chọn TC
- Chọn 10 TC Priority Cao có expected SRS khớp UAT: TC-SF01-01, SF02-01 (Long Nose Pliers hết hàng), SF04-01, SF04-02, SF12-01, SF12-02, SF13-01, SF13-02, SF22-01 ("CVV must be 3 or 4 digits."), SF22-02 ("Invalid card number format.").
- Không chọn: TC-SF03-xx, TC-SF10-01 (ô số lượng `max=99`, không chặn 11 – lệch REQ-SF-03, Open Question RV-01); TC-SF11-01 (Toolshop cho guest checkout); TC-SF14-01 (guest checkout không hiện mã hóa đơn).
- Locator ngoại lệ: nút xóa dòng giỏ hàng không có data-test/role/aria → `a.btn-danger` trong phạm vi dòng của sản phẩm.
