# Prompt Record – SM-WEB – DatNM7 – G3

> Mentor Loandtt1 cho phép dùng trợ lý AI Claude ngoài Gemini cho bài G3 – hướng dẫn qua Microsoft Teams, ngày 2026-12-30.

> Ghi mọi lần dùng AI. Raw output lưu nguyên bản ở `G3/raw_ai_output/`. Chỉ đưa dữ liệu công khai/giả vào AI.

| # | Ngày giờ | Prompt ID + version | Mục đích | Công cụ / model / tham số (temperature, top-p, max tokens) | Input (nguồn, version) | Raw output (file) | Nguồn kiểm chứng (SRS/KB/Swagger/UAT) | Quyết định (giữ/sửa/loại) + lý do | Thời gian (phút) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-30 13:30 | PR-G3-01 v1.0 (dựa trên PR-A1-01) | Review mini-SRS REQ-REG: lỗi yêu cầu + câu hỏi làm rõ | Claude claude-opus-5-5 (hội thoại, không chỉnh tham số) | Đề G3-A mini-SRS; REQ-SF-32 (02_SRS_Storefront.md sha256 fad8c2bc…); mã nguồn Toolshop ad84108 | `raw_ai_output/2026-12-30_PR-G3-01_1.md` | SRS, UAT (mã nguồn) | Giữ nội dung 11/11, sửa severity cả 11 → High, 0 loại | 7 |
| 2 | 2026-12-30 13:51 | PR-G3-02 v1.0 (dựa trên PR-A2-EP/BVA) | Test condition EP/BVA cho REQ-REG-02 (theo REQ-SF-32) và REQ-REG-04 | Claude claude-opus-5-5 (hội thoại, không chỉnh tham số) | Đề G3-A REG-02, REG-04; REQ-SF-32; kết quả review nhiệm vụ 1 (RG-05, RG-06, RG-09) | `raw_ai_output/2026-12-30_PR-G3-02_1.csv` | SRS, UAT (mã nguồn) | 14 AI → 13 giữ: 8 Keep, 5 Edit (ưu tiên REG-04 — → High), 1 Reject (COND-REG04-06) | 2 |
| 3 | 2026-12-30 13:55 | PR-G3-03 v1.0 (dựa trên PR-A3-TC) | 8 test case T02 có truy vết REQ/condition | Claude claude-opus-5-5 (hội thoại, không chỉnh tham số) | Đề G3-A; `G3/test_conditions.csv` (13 condition sau review); review nhiệm vụ 1 | `raw_ai_output/2026-12-30_PR-G3-03_1.csv` | SRS, UAT (mã nguồn) | 8/8 Keep (giữ ưu tiên theo SRS; chọn TC-REG-001, 002 để tự động hóa) | 3 |
| 4 | 2026-12-30 14:00 | PR-G3-04 v1.0 (dựa trên PR-A4-CODE) | Code Playwright TC-REG-001, TC-REG-002 | Claude claude-opus-5-5 (hội thoại, không chỉnh tham số) | `G3/test_cases.csv`; mã nguồn trang Register Toolshop ad84108 (data-test, validator); fixture/POM A4-3 | `tests/g3/register.spec.ts` (bản AI đầu tiên, commit task4) | UAT (CI Docker sprint5) | Keep – HV đọc code, giữ nguyên; pass 6/6 trên CI 2/2 lần (run 52700370614 attempt 1, 2) | 8 |

## Nội dung prompt (theo version)
### PR-G3-01 v1.0
```
Review mini-SRS REQ-REG-01..05 (+ REQ-SF-32 cho REG-02) theo 4 loại: Thiếu / Mâu thuẫn / Mơ hồ / Không kiểm thử được.
Mỗi lỗi: ID, REQ, loại, mô tả có căn cứ, severity; kèm 1 câu hỏi làm rõ gửi BA. Đối chiếu UAT (trang Register Toolshop).
Không thêm yêu cầu ngoài đề.
```
### PR-G3-02 v1.0
```
Thiết kế test condition cho REQ-REG-02 (quy tắc REQ-SF-32) và REQ-REG-04 bằng EP và BVA.
Mỗi condition: ID, REQ, mô tả, kỹ thuật, phân vùng/biên, expected theo SRS, ưu tiên.
Phủ đủ từng quy tắc; biên lấy từ con số trong SRS. Không tạo condition cho quy tắc không có trong SRS (UAT có thêm thì ghi note).
```
### PR-G3-03 v1.0
```
Viết đúng 8 test case theo header T02 cho mini-SRS REQ-REG, mỗi REQ có ít nhất 1 TC; mỗi TC truy vết req_id + condition_id
(từ G3/test_conditions.csv). Dữ liệu giả @example.com, mật khẩu ngẫu nhiên. Nhóm các condition cùng expected thành 1 TC data-driven.
TC không kiểm chứng được trên UAT thì ghi Blocked + lý do. Đề xuất 2 TC phù hợp tự động hóa.
```
### PR-G3-04 v1.0
```
Viết Playwright TypeScript cho TC-REG-001 và TC-REG-002 (data-driven 4 bộ) theo mẫu A4-3: tên test bắt đầu TC ID,
locator getByTestId theo data-test của trang Register, web-first assertion, không waitForTimeout/retry/skip,
dữ liệu giả @example.com riêng mỗi test, tái dùng ADDRESS + CheckoutPage.fillBillingAddress (chờ postcode lookup).
```

## Phần output AI bị sửa/loại
- Nhiệm vụ 1: severity của cả 11 lỗi đổi thành High (AI: 2 Critical, 5 Major, 4 Minor). Không loại mục nào.
- Nhiệm vụ 2: loại COND-REG04-06 (ngày sinh tương lai) – AI suy ra, SRS không nêu, tránh "bịa" yêu cầu; sửa ưu tiên 5 condition REG-04 từ "—" thành High.
- Nhiệm vụ 3: giữ nguyên 8/8 TC AI đề xuất (không sửa, không loại).
- Nhiệm vụ 4: giữ nguyên code AI (`tests/g3/register.spec.ts`), không sửa; HV đọc code và xác nhận chạy pass trên CI.
- Nhiệm vụ 5: prompt record do AI ghi theo từng lần dùng; HV điền quyết định, thời gian và xác nhận mentor.
- Đính chính: chú thích giờ "13:30–13:38" trong file raw là ước sai của AI; giờ thật AI xuất bản nháp 13:30–13:33. File raw giữ nguyên, không sửa.

## Mốc thời gian (start/end từng nhiệm vụ)
| Nhiệm vụ | Start | End | Commit |
|---|---|---|---|
| 1 | 13:30 | 13:37 | 76ba853 |
| 2 | 13:51 | 13:53 | d6fdfec |
| 3 | 13:55 | 13:58 | fb56bbc |
| 4 | 14:00 | 14:08 | 8c67539 |
| 5 | 13:30 (ghi liên tục) | 14:26 | (commit cuối) |

## Link run tự động hóa (nhiệm vụ 4)
- Workflow g3: https://github.com/datnguyenmanh11/sm-web-aat-labs_DatNM7/actions/runs/52700370614 – 6/6 pass (G3-ENV-01 + TC-REG-001 + TC-REG-002 a–d), retries 0, attempt 1 (14:08) và attempt 2 (14:16)
