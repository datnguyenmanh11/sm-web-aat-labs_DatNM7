# G3 – Khung nộp bài (chuẩn bị môi trường, không phải nội dung bài)

Khung trống được tạo trước giờ thi; toàn bộ nội dung do học viên tự làm trong 60 phút.

| Nhiệm vụ | File |
|---|---|
| 1 | `review_yeu_cau.md` (+ `review_yeu_cau_log.csv` tùy chọn) |
| 2 | `test_conditions.csv` |
| 3 | `test_cases.csv` (header T02) |
| 4 | `tests/g3/*.spec.ts` + link run workflow `g3` |
| 5 | `prompt_record.md`, `raw_ai_output/` |

Chạy test tự động:
- CI: Actions → **g3** → Run workflow (hoặc tự chạy khi push thay đổi `tests/g3/**`). Toolshop sprint5 Docker trên runner, retries = 0. Dữ liệu đăng ký nằm trong DB tạm của runner, bị xóa sau run.
- Local: `npx playwright test --project=g3` (mặc định trỏ Toolshop hosted; chỉ dùng dữ liệu giả `@example.com`).
- Spec `tests/g3/env_smoke.spec.ts` (G3-ENV-01) chỉ kiểm tra môi trường, không tính là 1 trong 2 TC nộp.
