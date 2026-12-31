# RP kick-off – DatNM7 – CR-01 SM-WEB

> **Trạng thái: NHÁP – chờ mentor xác nhận.**
> Học viên mang bản này vào buổi kick-off RP-1. Mentor sửa/duyệt từng mục và xác nhận ở mục 9 (tên + thời điểm).
> Bản nháp do trợ lý AI Claude soạn **trước** buổi đo, từ nội dung khóa học (06_RP_Change_Request, RP-1 trên LevelUp). Không có nội dung sản phẩm của bộ A hay bộ B.

## 1. Phạm vi
- **CR-01 – SM-WEB:** khuyến mãi SAOMAI10 và điểm thưởng. Regression Giỏ hàng & Checkout từ R0 (Toolshop v4, Sprint 4) sang R1 (Toolshop bản hiện tại).
- **Bộ A – Baseline (RP-1, cách làm cũ):** SAOMAI10, KB-06 mục 1–2.
- **Bộ B – After (RP-4, workflow AI đã freeze):** điểm thưởng, KB-06 mục 4.
- **Rò rỉ bộ B:** không chạy thử prompt hay workflow trên KB-06 mục 4 trước khi đo After (RP-2 chỉ chạy thử trên dữ liệu bộ A hoặc dữ liệu lab cũ).

## 2. Bộ tác vụ và tiêu chí chấm (giống nhau cho A và B, mỗi tác vụ ≤ 20 phút)
| # | Bộ A (SAOMAI10) | Bộ B (điểm thưởng) | Tiêu chí chấm "đạt" (đề xuất) |
|---|---|---|---|
| 1 | Review yêu cầu SAOMAI10, ghi lỗi/câu hỏi làm rõ | Review yêu cầu điểm thưởng | Review log: mỗi phát hiện có **trích dẫn nguyên văn** KB/SRS, có loại (Thiếu / Mâu thuẫn / Mơ hồ / Không kiểm thử được) và câu hỏi làm rõ; không có phát hiện bịa |
| 2 | Test condition SAOMAI10 | Test condition điểm thưởng | Mỗi condition có `req/KB`, `technique` (EP / BVA / decision table / state transition); không trùng (quy tắc 1.3); mọi điều khoản trong phạm vi KB có condition. Coverage do mentor tính theo benchmark (học viên không nhận benchmark trước) |
| 3 | 8 test case | 8 test case | 8 TC theo T02: precondition, steps, test data giả (@example.com, địa chỉ hư cấu), expected kiểm chứng được, truy vết về condition; 8/8 đạt review |
| 4 | 1 script regression thêm vào giỏ + checkout, chạy trên v4 và bản hiện tại | 1 script regression luồng hóa đơn | Script trên POM/fixture có sẵn; locator `data-test`/role; không `waitForTimeout`; **retries = 0**, không skip; run CI `rp-two-versions` cho kết quả đúng expected trên các bản yêu cầu (có link run) |
| 5 | Phân tích 1 lỗi with-bugs chưa dùng ở A5-3 | Phân tích 1 lỗi with-bugs khác (không trùng A5-3 và bộ A) | Bug report T03 đủ trường, tái hiện ≥ 2 lần (x/y); RCA worksheet có giả thuyết, bằng chứng cho/chống, nguyên nhân gốc có căn cứ |

## 3. Đơn vị output và productivity
- **Đơn vị output (đề xuất):** 1 tác vụ đạt tiêu chí chấm. Mỗi bộ có tối đa 5 output.
- **Productivity** = số tác vụ đạt / giờ làm thực tế (đã trừ gián đoạn ghi riêng).
- **Điều kiện G5:** After/Baseline ≥ 1,20.
- Chi tiết (số phát hiện, số condition, số TC đạt, số giả thuyết giữ/loại) ghi kèm để phân tích, nhưng không dùng làm đơn vị.
- Tác vụ không đạt tiêu chí thì **không tính là output**. Thời gian của nó vẫn tính vào tổng.

## 4. "Cách làm cũ" ở Baseline
- **Không dùng GenAI** dưới bất kỳ hình thức nào để sinh, đánh giá hay rà soát nội dung: không Gemini, không ChatGPT, **không trợ lý Claude**, không Copilot hay gợi ý code AI trong IDE.
- **Được dùng** (như trước khóa): IDE (đã tắt gợi ý AI), DevTools, Playwright và trình chạy test, template T02/T03/RCA, khung POM/fixture có sẵn của repo (tái sử dụng từ A4-3, ghi nguồn), tài liệu SRS/KB.
- **Câu hỏi cho mentor:** Playwright codegen (ghi thao tác, không phải GenAI) có được dùng ở Baseline không? Nếu được thì cũng được dùng ở After (giữ công bằng).
  - **Trả lời (2026-12-30, mentor Loandtt1 – HV ghi lại):** Có. Codegen được dùng ở cả Baseline và After.
- Lỡ dùng AI thì ghi trung thực vào F3 log và báo mentor.

## 5. Mốc acceptance rate
- **90,0%**: acceptance rate A3-2 tính ở A6-3 (36/40; nguồn `A6-3/T06_KPI_AAT.csv`, `A3-2/A3_Review_Decision_Log.csv`).
- Bộ A làm thủ công nên không có TC do AI sinh.
- **Điều kiện G5:** acceptance rate của 8 TC bộ B (AI sinh, review Giữ / Sửa nhỏ / Sửa lớn / Loại) **không thấp hơn 90,0%**.

## 6. Người chấm
- Mentor AAT chấm cả bộ A và bộ B (cùng một người, cùng tiêu chí mục 2), hoặc 2 người chấm độc lập.
- Ghi tên ở mục 9.

## 7. Môi trường và dữ liệu (ghi lúc chuẩn bị, 2026-12-27 10:06 +07)
| Thành phần | Version / nguồn |
|---|---|
| Toolshop R0 (v4) hosted | https://v4.practicesoftwaretesting.com – title "Toolshop - v4.0"; API `api-v4…/status` = `{"version":"4.0"}` |
| Toolshop R1 (bản hiện tại) hosted | https://practicesoftwaretesting.com – title "Toolshop - v5.0", footer "v2.5 \| Built 2026-12-22 \| Angular 20.0.5"; API `/status` = `{"version":"5.0"}`. **Khác build lúc làm lab (2026-12-14)** |
| Toolshop with-bugs | https://with-bugs.practicesoftwaretesting.com (v5.0 with bugs); API `api-with-bugs…/status` 200 |
| CI (tác vụ 4) | Workflow `rp-two-versions`: Docker image dựng sẵn `testsmith/practice-software-testing-sprint4-*` (R0) và `…-sprint5-*` (R1), clone repo testsmith-io/practice-software-testing nhánh `main` (commit 296d0fb lúc chuẩn bị). Lý do: hosted chặn runner GitHub Actions (Cloudflare, xem A4-3). Docker sprint4 tương ứng v4 hosted – **mentor Loandtt1 chấp nhận Docker sprint4 = bản v4 (R0), 2026-12-30** |
| Trình duyệt / máy | Cùng máy và cùng trình duyệt cho A và B (học viên ghi: …) |
| Playwright | `@playwright/test` 1.48.2 (ghim trong package.json), Chromium của Playwright |
| SRS / KB | Bộ tài liệu khóa học (U05, file ngày 2026-11-03): `02_SRS_Storefront.md` sha256 `fad8c2bcf0c9458c…`; `KB-06_Khuyen_mai_thanh_vien.md` (hiệu lực 01/01/2026) sha256 `523f01d4e9902786…` |
| Model (chỉ cho bộ B) | Gemini `gemini-3.5-flash-lite` qua Colab, temperature 0.2. Version cuối ghi khi freeze ở RP-4 |

## 8. Quy tắc đo
1. Bấm giờ bằng `RP/tools/rp_timer.py`. Script ghi start/stop **ngay lúc làm** vào `RP/raw_time_log.csv` (append-only). Không ước lượng, không điền bù.
2. Mỗi lúc chỉ một tác vụ. Gián đoạn ngoài tầm kiểm soát (mạng, Toolshop chậm, chờ BA) dùng `pause`/`resume` có lý do, ghi thành dòng riêng và không cộng vào thời gian tác vụ.
3. Chuẩn bị (mở tài liệu, template, môi trường) làm **trước** khi bấm `start`.
4. Vượt 20 phút thì không dừng đồng hồ giả tạo. Ghi thời gian thật và lý do.
5. Ghi sai thì dùng `fix` (dòng đính chính có lý do, mentor xác nhận), không sửa dòng cũ. Lần đo không hợp lệ (ví dụ bấm thử lệnh, không có sản phẩm) thì dùng `void` (có lý do) rồi đo lại. Dòng cũ vẫn giữ nguyên trong log; chỉ tính lần đo sau `void` cuối.
6. Commit raw log và sản phẩm ngay sau mỗi tác vụ. Commit cuối của Baseline: **"RP-1 Baseline"**.
7. Báo cáo cả kết quả xấu; không cherry-pick.
8. Hiệu ứng học: Baseline luôn làm trước. Ghi nhận trong T13 mục 4.

## 9. Lỗi with-bugs đã dùng ở A5-3 (không dùng lại cho tác vụ 5)
- **5 lỗi đã phân tích:**
  - BUG-A5-01: nút "+" số lượng.
  - BUG-A5-02: thêm lại cùng sản phẩm ghi đè số lượng; toast "Oeps".
  - BUG-A5-03: nút xóa dòng giỏ.
  - BUG-A5-04: mục thanh toán "Errror 304".
  - BUG-A5-05: trường Payment không đổi theo phương thức.
- **Quan sát đã ghi trong test summary A5-3 (OBS-01..06):** thành tiền dòng "$00.00"; header cột xóa; nút Address không nhãn; lỗi chính tả; menu Home → Contact; nút favourites đè nút cart.
- **Câu hỏi cho mentor:** các OBS chưa phân tích có được dùng cho tác vụ 5 không, hay phải chọn lỗi hoàn toàn mới?
  - **Trả lời (2026-12-30, mentor Loandtt1 – HV ghi lại):** Có. OBS-01..06 của A5-3 được dùng cho tác vụ 5.

## 10. Xác nhận
| Vai trò | Tên | Thời điểm | Ghi chú |
|---|---|---|---|
| Mentor (QA Lead) | | | Đồng ý / sửa mục: … |
| Học viên | DatNM7 | | |

## 11. Thay đổi sau kick-off
| Thời điểm | Mục | Thay đổi | Ai đồng ý |
|---|---|---|---|
| 2026-12-31 | 1, 2, 3, 8 | **Quyết định mentor Loandtt1 (HV chuyển lời, 2026-12-31 17:21):** (1) giữ bộ B = KB-06 mục 4, ghi sai lệch do HV đã làm mục 4 trong Baseline; (2) A3 tính đạt dù vượt 20 phút; (3) A4 (có AI) loại khỏi phép so After/Baseline; (4) A5 (OBS-05) chấm **đạt**; (5) duyệt workflow v0.6 và freeze ngay (không họp RP-3 riêng) | Mentor Loandtt1 (HV chuyển lời) |
| 2026-12-31 | 1, 4, 8 | **Rò rỉ bộ B do HV:** bản làm lại A1–A3 (~15:30–15:54) phủ cả KB-06 mục 3–5, gồm **mục 4 điểm thưởng (bộ B)** – HV đã review/thiết kế condition/TC cho mục 4 trước khi đo After. Phần ngoài phạm vi chuyển sang `RP/setA/_void_2026-12-31/scope_out_*.csv`; setA giữ mục 1–2 (A1: ISS-01, 02; A2: C6-01..07; A3: TC-601..603, HV viết thêm 5 TC). Trợ lý AI cũng đã đọc nội dung mục 4 qua các file này. **Cần mentor quyết định:** đổi chủ đề bộ B hoặc chấp nhận sai lệch | HV báo mentor – chờ quyết định |
| 2026-12-31 | 4, 8 | **Hủy Baseline A1–A3 lần 1:** nội dung trùng output chạy thử RP-2 (AI, dữ liệu KB-02) và lệch phạm vi bộ A. HV chọn làm lại A1–A3 bằng tay trên SAOMAI10 (KB-06 mục 1–2), không AI; bản cũ lưu ở `RP/setA/_void_2026-12-31/`. A4 giữ (AI hỗ trợ theo cho phép mentor) | HV quyết định; báo mentor |
| 2026-12-31 | 1 | **Rò rỉ nhỏ bộ B (trợ lý AI):** khi liệt kê tiêu đề KB-06 để tìm mục 1–2, trợ lý Claude đã thấy ~40 ký tự đầu của mục 4 (điểm thưởng). Workflow After chạy bằng Gemini (prompt không chứa nội dung KB-06) nên ảnh hưởng nhỏ; ghi để minh bạch | Trợ lý AI tự báo |
| 2026-12-31 | 4, 8 | **Đổi cách làm Baseline tác vụ A4:** mentor Loandtt1 cho phép dùng AI (trợ lý Claude) ở A4 vì HV chưa có kỹ năng automation (HV báo lại, 2026-12-31). Hệ quả: A4 không còn là "cách làm cũ" → so sánh A4/B4 không phản ánh tác động workflow AI; đề xuất loại tác vụ 4 khỏi phép so After/Baseline (G5) hoặc mentor quyết định cách tính. Thời gian A4 vẫn bấm giờ đầy đủ | Mentor Loandtt1 (HV chuyển lời) – chờ ghi nhận cách tính |
| 2026-12-30 | 8 | **Công khai rủi ro nhiễm Baseline:** chạy thử RP-2 (trial #6) cho thấy fixture `cartWithProduct` (A4-3) fail trên Docker sprint4 (v4), pass trên bản hiện tại. Chưa chẩn đoán để không ảnh hưởng A4; HV đã biết thông tin này trước khi làm Baseline A4 | (chờ mentor ghi nhận) |
| 2026-12-30 | 4, 7, 9 | Ghi câu trả lời 3 câu hỏi mở: codegen được dùng (Baseline + After); Docker sprint4 = v4; OBS A5-3 dùng được cho tác vụ 5 | Mentor Loandtt1 (HV chuyển lời) |
