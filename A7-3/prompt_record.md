# Prompt record – A7-3 – DatNM7

> Theo mục 1.7 Lab Guide. Case API và code do trợ lý AI (Claude) đề xuất trong hội thoại; mỗi case được đối chiếu Swagger Toolshop sprint5 (`storage/api-docs/api-docs.json` trong repo Toolshop), mã nguồn API sprint5 và SRS mục 4 / REQ-SF-30, 31. Bản nháp đầu (trước CI) = commit `cd0c616` (`tests/api/`, `schemas/`). Quyết định từng case: `A7_API_AI_Evidence.csv`.

| # | Prompt ID + version | Model + tham số (temperature, top_p, max_tokens) | Input (nguồn) | Raw output (đường dẫn) | Nguồn kiểm chứng (SRS/KB/Swagger/UAT) | Quyết định giữ/sửa/loại | Lý do | Thời gian |
|---|---|---|---|---|---|---|---|---|
| 1 | PR-A7-API v1.0 "Thiết kế ≥ 15 logical TC API cho giỏ hàng/hóa đơn/đăng nhập: oracle status + schema + body; phủ contract, 401/403, 4xx không 5xx, ≥ 1 data-driven; không ghi token/mật khẩu" | Trợ lý AI Claude (Opus 5.5) | SRS mục 4 + REQ-SF-30/31; Swagger + routes/controllers Toolshop sprint5; starter U09 `tests/api/cart.api.spec.ts`; mutant proxy U09 | Commit `cd0c616` (20 case, 24 test) | Swagger, SRS, mã nguồn API | 20 case: 19 giữ, 1 sửa (API-TC-18) | Xem `A7_API_AI_Evidence.csv` | 2026-12-09 22:01–22:08 |
| 2 | (chạy CI) | – | Workflow `api-mutants.yml` | Run 48332352825 | UAT (Toolshop Docker bản chuẩn) | Sửa API-TC-18 | Dạng 422 của /invoices khác giả định | 2026-12-09 22:08–22:13 |

## Phần AI sinh đã sửa (nếu có)
- **API-TC-18:** bản nháp dùng schema lỗi validate của giỏ hàng (`message` + `errors`). CI bản chuẩn (run 48332352825) cho thấy `POST /invoices` trả `{billing_street: [...], billing_city: [...]}` → thêm `schemas/field_errors.schema.json`, đổi oracle.
- **API-TC-17:** giữ oracle 403 theo SRS dù mã nguồn Toolshop trả 404 → `test.fail()` + OQ-A7-01; bổ sung **API-TC-19** (không 2xx, không lộ dữ liệu) để vẫn bắt được BOLA.
- **Accept: application/json** cho project `api` (`playwright.config.ts`): thiếu header này Laravel trả 302 thay vì 422 JSON.
- Tài khoản test đăng ký lúc chạy (email `@example.com`, mật khẩu sinh ngẫu nhiên) → không cần Secrets, không có token/mật khẩu trong repo.
