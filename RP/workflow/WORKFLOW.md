# RP Workflow After – CR-01 SM-WEB (bộ B: điểm thưởng)

| Mục | Giá trị |
|---|---|
| Version | **v1.0 – FROZEN** (2026-12-31; 5 prompt PR-RP-B1..B5 v1.0) |
| Trạng thái | Draft → Trial (RP-2) → Reviewed (RP-3, PR "RP workflow v1" được mentor approve) → **Frozen** (trước RP-4) |
| Commit freeze | (commit chứa dòng này – xem `git log RP/workflow/WORKFLOW.md`); mọi thay đổi sau freeze ghi kickoff mục 11 và báo mentor |
| Người soạn / review | DatNM7 (soạn, trợ lý AI Claude hỗ trợ dựng khung) / mentor Loandtt1 (RP-3) |
| Phạm vi áp dụng | 5 tác vụ bộ B, tiêu chí chấm giống bộ A (`RP/kickoff.md` mục 2), mỗi tác vụ ≤ 20 phút |

## 0. Nguyên tắc chung
1. **Chống rò rỉ bộ B:** không mở, chạy thử prompt hay workflow trên KB-06 mục 4 trước lần đo After. Chạy thử (RP-2) chỉ dùng dữ liệu lab cũ hoặc bộ A **sau khi Baseline đã đo xong** – ghi nguồn ở `trial_log.md`.
2. **Cùng điều kiện với Baseline:** cùng người làm, cùng tiêu chí, cùng môi trường (`kickoff.md` mục 7), cùng công cụ không-AI (IDE, DevTools, Playwright, codegen, template, POM/fixture repo). Khác biệt duy nhất: các bước AI ghi dưới đây.
3. **AI chỉ đề xuất, người quyết định:** mọi output AI qua cổng review của tác vụ đó; raw output lưu nguyên văn ở `RP/raw_ai_output/`, không sửa.
4. **Dữ liệu đưa vào AI:** chỉ loại Công khai / Hư cấu / Giả (F3-1). Không đưa token, mật khẩu, dữ liệu cá nhân thật. Có sự cố → ghi `F3_AI_Usage_Escalation_Log.csv`.
5. **Bấm giờ:** `python RP/tools/rp_timer.py start B<n> "…"` (mã B tự ghi method After) … `stop B<n> --ok yes|no --note "…"`; thời gian gọi AI và chờ CI tính vào tác vụ. Gián đoạn dùng `pause`/`resume`.
6. **Acceptance rate (G5):** chỉ tính trên 8 TC của B3 = (Keep + Minor-edit) / 8 TC AI sinh; mốc ≥ 90,0% (`kickoff.md` mục 5).

## 1. Công cụ AI (HV chốt 2026-12-30)
| Mục | Lựa chọn | Quyết định |
|---|---|---|
| Model sinh nội dung | (a) Gemini qua Colab `llm_client` (key khóa, log token, temperature cố định) – (b) trợ lý Claude trong hội thoại | ✅ **(a) Gemini qua Colab `llm_client`** – công cụ khóa duyệt, tham số cố định, log token → tái lập được. Model cụ thể ghi khi chạy thử (như A5-3: `gemini-3.5-flash-lite`) và giữ nguyên sau freeze |
| Tham số | temperature 0.2 (như PR-A1-01 / A2 / A3 / A5) – max tokens theo prompt | ✅ **temperature 0.2**, max tokens ghi trong từng prompt |
| Gợi ý code ở B4 | (a) AI viết theo PR-A4-CODE – (b) chỉ codegen + tự viết | ✅ **(a) AI (Gemini, cùng model) viết theo PR-RP-B4**; codegen dùng lấy locator (được phép cả Baseline/After) |

## 2. Quy trình từng tác vụ
| Tác vụ | Input | Bước AI (prompt) | Cổng review của HV (checklist) | Output | Đạt khi |
|---|---|---|---|---|---|
| B1 Review yêu cầu | KB-06 mục 4 + SRS liên quan | PR-RP-B1 v1.0 (từ PR-A1-01) → danh sách phát hiện có trích dẫn | Mỗi phát hiện: trích dẫn có thật trong KB/SRS? đúng loại? không bịa? câu hỏi rõ? → Keep/Edit/Reject + lý do | `setB/B1_review_log.csv` | kickoff mục 2, tác vụ 1 |
| B2 Test condition | KB-06 mục 4 + review log B1 | PR-RP-B2 v1.0 (từ PR-A2 khung + PR-A2-V2) → condition theo EP/BVA/DT/ST | Mỗi condition: có `req/KB`, kỹ thuật đúng, không trùng, không suy diễn ngoài KB; mọi điều khoản đã có condition | `setB/B2_conditions.csv` | tác vụ 2 |
| B3 8 test case | `B2_conditions.csv` + bảng ánh xạ Toolshop | PR-RP-B3 v1.0 (từ PR-A3-TC) → 8 TC T02 | Từng TC: precondition, steps khả thi trên UAT, data giả, expected kiểm chứng được, truy vết → Keep/Minor/Major/Reject. Cờ máy runner (số TC = 8, tc_id, "hoặc/có thể") phải xử lý hết; expected có "hoặc" **chỉ chấp nhận khi là nguyên văn tiêu chí SRS/KB** (oracle đạt khi một trong các kết quả đó xảy ra), ngược lại Sửa nhỏ | `setB/B3_testcases.csv` | tác vụ 3; acceptance ≥ 90,0% |
| B4 Script regression hóa đơn | 1 TC của B3 + POM/fixture repo | PR-RP-B4 v1.0 (từ PR-A4-CODE, Gemini; `{versions}` = khác biệt v4 ghi ở `RP/setA/A4_ci_run.md`) → spec; codegen lấy locator | Đọc từng đoạn code: locator `data-test`/role, web-first, không `waitForTimeout`/skip, retries 0; chạy `rp-two-versions` | `tests/rp/B4_regression.spec.ts`, `setB/B4_ci_run.md` | tác vụ 4 (link run) |
| B5 RCA 1 lỗi with-bugs | Lỗi mới (không trùng A5-3, bộ A) + bằng chứng hộp đen | PR-RP-B5 v1.0 (từ PR-A5-01) → giả thuyết RCA | Giả thuyết nào có bằng chứng cho/chống; loại giả thuyết sai có lý do; tái hiện ≥ 2 lần | `setB/B5_BUG-RP-B.md`, `setB/B5_RCA_worksheet.md` | tác vụ 5 |

## 3. Ghi chép bắt buộc
- Đo After: các ô Colab trong `RP/workflow/after_cells.md`. Chạy AI: `RP/workflow/rp_ai_runner.py` trên Colab (sửa khối CẤU HÌNH: MODE, TASK, VERSION, INPUTS). Lưu raw output + input đã gửi + log token; gắn cờ Q✓/Q✗ cho trích dẫn.
- `RP/prompt_record.md`: mỗi lần gọi AI (prompt ID + version, model + tham số, input, raw output, nguồn kiểm chứng, quyết định, phút).
- `RP/workflow/trial_log.md`: mọi lần chạy thử ở RP-2 và thay đổi workflow kèm lý do.
- `RP/raw_time_log.csv`: append-only, commit ngay sau mỗi tác vụ.

## 4. Checklist freeze (trước RP-4)
- [x] Đã chốt mục 1 (công cụ, tham số) – 2026-12-30.
- [x] 5 prompt PR-RP-B1..B5 có nội dung cuối, version v1.0, nằm trong `prompts/` (2026-12-30: B1, B2, B3, B5 v1.0; B4 chờ bổ sung `{versions}` cho v4).
- [x] Chạy thử ≥ 1 lần mỗi tác vụ trên dữ liệu không phải bộ B; lỗi đã sửa ghi `trial_log.md` (trial #1–16, 2026-12-30).
- [x] Xóa `tests/rp/TRIAL_B4.spec.ts` (chỉ dùng chạy thử).
- [x] Mentor duyệt workflow v0.6 và cho freeze ngay, không họp RP-3 riêng (HV chuyển lời 2026-12-31; ghi `RP/review_RP3.md` mục 4–5, kickoff mục 11) – không có PR riêng.
- [x] Ghi commit freeze ở bảng đầu file; đổi trạng thái thành **Frozen**.

## 5. Change log
| Version | Ngày | Thay đổi | Lý do |
|---|---|---|---|
| v0.1 | 2026-12-30 | Dựng khung (chưa chạy thử) | RP-2 |
| v1.0 | 2026-12-31 | FREEZE: B4 v0.2 → v1.0 (khác biệt v4 qua `{versions}`), xóa TRIAL_B4; trạng thái Frozen | Mentor duyệt v0.6, cho freeze ngay |
| v0.6 | 2026-12-30 | Trial #16: B3 v0.3 đạt (tc_id, gộp); chọn cách A – "hoặc" nguyên văn SRS xử lý ở cổng review B3. Nâng B1, B2, B3, B5 lên v1.0 | HV chọn cách A |
| v0.5 | 2026-12-30 | Chạy lại v0.2 (trial #11–14): B2 0/51 Q✗, B3 gộp data-driven nhưng còn tc_id sai + "hoặc" → v0.3, B4 assertion giá trị, B5 JSON hợp lệ; runner: cờ máy B3, đánh số lần theo số lớn nhất | `trial_log.md` #11–14 |
| v0.4 | 2026-12-30 | Chạy thử lần 1 (trial #1–5, dữ liệu lab cũ): B1 đạt; sửa B2 (trích 1 ô), B3 (gộp data-driven, expected xác định), B4 (assertion giá trị), B5 (JSON hợp lệ) → v0.2. Rủi ro: B2 sinh 55 condition – review có thể vượt 20 phút | `trial_log.md` #1–5 |
| v0.3 | 2026-12-30 | Soạn PR-RP-B1..B5 v0.1 (từ library v2) + `rp_ai_runner.py` (chặn input bộ B ở chế độ trial) | Chuẩn bị chạy thử |
| v0.2 | 2026-12-30 | Chốt công cụ: Gemini qua Colab `llm_client`, temperature 0.2; B4 AI viết code theo PR-RP-B4 | HV chọn theo đề xuất (tái lập, đúng công cụ khóa duyệt) |
