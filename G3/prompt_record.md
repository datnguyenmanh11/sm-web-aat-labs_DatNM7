# Prompt Record – SM-WEB – DatNM7 – G3


> Ghi mọi lần dùng AI. Raw output lưu nguyên bản ở `G3/raw_ai_output/`. Chỉ đưa dữ liệu công khai/giả vào AI.

| # | Ngày giờ | Prompt ID + version | Mục đích | Công cụ / model / tham số (temperature, top-p, max tokens) | Input (nguồn, version) | Raw output (file) | Nguồn kiểm chứng (SRS/KB/Swagger/UAT) | Quyết định (giữ/sửa/loại) + lý do | Thời gian (phút) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-30 13:30 | PR-G3-01 v1.0 (dựa trên PR-A1-01) | Review mini-SRS REQ-REG: lỗi yêu cầu + câu hỏi làm rõ | Claude claude-opus-5-5 (hội thoại, không chỉnh tham số) | Đề G3-A mini-SRS; REQ-SF-32 (02_SRS_Storefront.md sha256 fad8c2bc…); mã nguồn Toolshop ad84108 | `raw_ai_output/2026-12-30_PR-G3-01_1.md` | SRS, UAT (mã nguồn) | Giữ nội dung 11/11, sửa severity cả 11 → High, 0 loại | 7 |

## Nội dung prompt (theo version)
### PR-G3-01 v1.0
```
Review mini-SRS REQ-REG-01..05 (+ REQ-SF-32 cho REG-02) theo 4 loại: Thiếu / Mâu thuẫn / Mơ hồ / Không kiểm thử được.
Mỗi lỗi: ID, REQ, loại, mô tả có căn cứ, severity; kèm 1 câu hỏi làm rõ gửi BA. Đối chiếu UAT (trang Register Toolshop).
Không thêm yêu cầu ngoài đề.
```

## Phần output AI bị sửa/loại
- Nhiệm vụ 1: severity của cả 11 lỗi đổi thành High (AI: 2 Critical, 5 Major, 4 Minor). Không loại mục nào.
- Đính chính: chú thích giờ "13:30–13:38" trong file raw là ước sai của AI; giờ thật AI xuất bản nháp 13:30–13:33. File raw giữ nguyên, không sửa.

## Mốc thời gian (start/end từng nhiệm vụ)
| Nhiệm vụ | Start | End | Commit |
|---|---|---|---|
| 1 | 13:30 | 13:37 | (HV điền hash sau khi commit) |

## Link run tự động hóa (nhiệm vụ 4)
