# RP-3 – Biên bản mentor review workflow After (CR-01)

> **Trạng thái: ĐÃ DUYỆT (không họp riêng) – mentor duyệt qua HV 2026-12-31 17:21.** Học viên mang bản này vào buổi RP-3 (30'). Mentor ghi nhận xét, quyết định và ký xác nhận ở mục 5.
> Phần 1–3 do học viên chuẩn bị (trợ lý AI Claude hỗ trợ tổng hợp từ repo); phần 4–5 điền trong buổi họp.

## 1. Tài liệu review
| Mục | Đường dẫn | Version / commit |
|---|---|---|
| Workflow After | `RP/workflow/WORKFLOW.md` | v0.6 (commit khi họp: …) |
| Prompt | `RP/workflow/prompts/PR-RP-B1..B5_v1.0.md` (B4: v0.2) | B1, B2, B3, B5 v1.0; B4 v0.2 |
| Chạy thử | `RP/workflow/trial_log.md`, `RP/prompt_record.md`, `RP/raw_ai_output/` | trial #1–16 (2026-12-30) |
| Kick-off / protocol | `RP/kickoff.md` | mục 10 chờ mentor xác nhận |
| Dữ liệu đo Baseline | `RP/raw_time_log.csv`, `RP/T06_KPI_AAT.csv`, `RP/setA/` | (điền khi Baseline xong) |

## 2. Tóm tắt chạy thử (dữ liệu lab cũ, không dùng KB-06)
| Tác vụ | Số lần thử | Kết quả cuối | Thay đổi chính |
|---|---|---|---|
| B1 Review | 1 | 9 phát hiện, 9/9 trích dẫn nguyên văn | Không |
| B2 Condition | 3 (gồm 1 lần lặp v0.1) | 51 condition, 0/51 trích dẫn sai | Trích nguyên văn đúng MỘT ô bảng |
| B3 8 TC | 4 (gồm 1 lần lặp v0.1) | 8 TC, tc_id đúng, gộp data-driven | Bắt buộc gộp, tc_id cố định, xử lý "hoặc" (cách A) |
| B4 Script | 3 + 2 lần CI | Pass bản hiện tại; **fail v4 ở fixture A4-3** (chưa chẩn đoán) | Assertion giá trị cho mọi ý expected |
| B5 RCA | 3 (gồm 1 lần lặp v0.1) | JSON hợp lệ, 3 giả thuyết, H1 khớp nguyên nhân đã biết | Yêu cầu JSON hợp lệ |

## 3. Rủi ro và câu hỏi cho mentor
| # | Rủi ro / câu hỏi | Đề xuất của học viên |
|---|---|---|
| R1 | B2 sinh ~50 condition: review hết có thể vượt 20 phút/tác vụ | Giữ đủ condition (coverage), chấp nhận rủi ro thời gian; hoặc mentor cho phép giới hạn phạm vi điều khoản |
| R2 | **Nhiễm Baseline:** HV đã biết fixture giỏ hàng A4-3 fail trên v4 trước khi làm A4 (trial #6) | Mentor ghi nhận; HV ghi thời gian A4 trung thực; chẩn đoán v4 chỉ làm sau khi đo A4 |
| R3 | B4 phần v4 chưa hoàn thiện → chưa thể freeze | Sau Baseline A4: chẩn đoán, bổ sung `{versions}` cho PR-RP-B4, chạy thử lại, nâng v1.0 |
| R4 | Công cụ After = Gemini qua Colab (`gemini-3.5-flash-lite`, temperature 0.2) | Mentor xác nhận phù hợp protocol |
| R5 | Cổng review B3: "hoặc" chấp nhận khi nguyên văn SRS/KB | Mentor xác nhận cách xử lý |

## 4. Nhận xét và quyết định của mentor (điền trong buổi họp)
| # | Mục | Nhận xét | Quyết định (Đồng ý / Sửa / Không đồng ý) | Hành động + hạn |
|---|---|---|---|---|
| 1 | Workflow v0.6 + prompt | Duyệt | Đồng ý | Freeze ngay (v1.0) |
| 2 | R1 – B2 nhiều condition | – | Chấp nhận rủi ro thời gian | – |
| 3 | R2 – nhiễm Baseline / rò rỉ bộ B mục 4 | Giữ bộ B = KB-06 mục 4 | Đồng ý, ghi sai lệch | Ghi kickoff mục 11 |
| 4 | A3 vượt 20 phút; A4 có AI; A5 | A3 đạt; A4 loại khỏi so sánh; A5 đạt | Đồng ý | T06 cập nhật |

## 5. Xác nhận
| Vai trò | Tên | Thời điểm | Kênh | Ghi chú |
|---|---|---|---|---|
| Mentor | Loandtt1 | 2026-12-31 17:21 (+07) | HV chuyển lời | Duyệt v0.6, freeze ngay; không có PR riêng |
| Học viên | DatNM7 | 2026-12-31 | Chat | Ghi lại quyết định |
