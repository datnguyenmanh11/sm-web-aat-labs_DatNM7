# G3 – Đề G3-A Đăng ký tài khoản (REQ-REG)

Khung file và workflow `g3` được tạo trước giờ thi (chỉ header). Nội dung bài do học viên làm với hỗ trợ AI (Claude; Gemini theo khóa), theo cho phép của mentor Loandtt1 (Teams, 2026-12-30). Học viên review và ra quyết định cho mọi output AI – xem `prompt_record.md`.

| Nhiệm vụ | File |
|---|---|
| 1 | `review_yeu_cau.md` |
| 2 | `test_conditions.csv` |
| 3 | `test_cases.csv` (header T02) |
| 4 | `tests/g3/*.spec.ts` + link run workflow `g3` |
| 5 | `prompt_record.md`, `raw_ai_output/` (bản AI gốc NV1–3; NV4 là commit `8c67539`) |

Chạy test tự động:
- CI: Actions → **g3** → Run workflow (hoặc tự chạy khi push thay đổi `tests/g3/**`). Toolshop sprint5 Docker trên runner, retries = 0. Dữ liệu đăng ký nằm trong DB tạm của runner, bị xóa sau run.
- Local: `npx playwright test --project=g3` (mặc định trỏ Toolshop hosted; chỉ dùng dữ liệu giả `@example.com`).
- Spec `tests/g3/env_smoke.spec.ts` (G3-ENV-01) chỉ kiểm tra môi trường, không tính là 1 trong 2 TC nộp.
