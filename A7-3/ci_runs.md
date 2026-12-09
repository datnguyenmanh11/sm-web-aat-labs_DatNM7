# A7-3 – CI runs

Workflow `.github/workflows/api-mutants.yml`: dựng Toolshop **sprint5 local Docker** trên runner (bản hosted chặn runner GitHub bằng Cloudflare – xem A4-3/flaky_notes.md), chạy **mutant proxy** của starter U09 (`scripts/ci/mutant_proxy.mjs`, cổng 8099 → API 8091) rồi chạy `npx playwright test --project=api` (retries = 0). Ma trận: `none` (proxy trong suốt = bản chuẩn, bắt buộc xanh) và M1…M5, ALL.

Run chốt: https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983 (commit `9e7a5c6`) – 20 logical TC / 24 test (API-TC-07 có 5 bộ dữ liệu).

| Target | URL/biến | Link run | Kết quả | Case fail (đúng kỳ vọng?) |
|---|---|---|---|---|
| Bản chuẩn | `API_URL=http://localhost:8099`, `MUTANTS=` (none) → Toolshop sprint5 | [job none](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405389949) | **Xanh 24/24** (API-TC-17 là `test.fail()` – xem dưới) | – |
| Mutant M1 (500 khi quantity sai) | `MUTANTS=M1` | [job M1](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405390413) | 20 đạt / 4 fail | **API-TC-07** (4 bộ "abc", -1, 0, null nhận 500 thay 422; bộ 100 vẫn 422 vì proxy coi là số nguyên dương) – ✅ đúng |
| Mutant M2 (thiếu token vẫn 200) | `MUTANTS=M2` | [job M2](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405391392) | 23 / 1 | **API-TC-13** – ✅ đúng |
| Mutant M3 (POST /carts mất `id`) | `MUTANTS=M3` | [job M3](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405390775) | 12 / 12 | **API-TC-01** (sai schema) – ✅ đúng; các case khác fail dây chuyền vì mọi luồng phải tạo giỏ trước (helper `newCart`) |
| Mutant M4 (BOLA: hóa đơn người khác trả 200) | `MUTANTS=M4` | [job M4](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405390374) | 23 / 1 | **API-TC-19** – ✅ đúng (API-TC-17 vẫn là `test.fail()` nên TC-19 là case bắt BOLA) |
| Mutant M5 (`in_stock` → `stock`) | `MUTANTS=M5` | [job M5](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405390485) | 7 / 17 | **API-TC-20** (contract) – ✅ đúng; case cần chọn sản phẩm còn hàng fail dây chuyền (helper `inStockProductId`) |
| Tất cả (ALL) | `MUTANTS=ALL` | [job ALL](https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/48332746983/job/148405390531) | 4 / 20 | Gồm đủ 5 case trên |

Bảng tổng hợp do `scripts/ci/api_mutant_summary.mjs` in ở job `summary` của run.

Lần chạy trước (run 48332352825, commit `cd0c616`): bản chuẩn đỏ 1 case – **API-TC-18** do schema lỗi của `/invoices` khác giả định → sửa oracle theo response thực tế (ghi trong `A7_API_AI_Evidence.csv`).

Case dùng `test.fail()` (oracle 403 theo mục 1.6) + link defect/Open Question:
- **API-TC-17** – `GET /invoices/{id của B}` với token A: SRS REQ-SF-31/REQ-API-02 yêu cầu **403**, Toolshop trả **404** (`InvoiceService::getInvoice` lọc theo user rồi `findOrFail`). Giữ oracle 403 → **OQ-A7-01** (Open Question gửi mentor/PO: có chấp nhận 404 để không lộ sự tồn tại của hóa đơn?). Dữ liệu hóa đơn B không bị lộ (đã kiểm bằng API-TC-19).
