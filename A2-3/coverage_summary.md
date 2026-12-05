# A2-3 – Coverage summary

Coverage = (Match + 0,5 × Partial) / 30 × 100 (quy ước 1.3). Benchmark: `KEY_AAT_coverage_benchmark.csv` (30 condition, trainer phát sau khi hoàn thành v1).

| Version | Match | Partial | Miss | Duplicate loại | Hallucination loại | Extra hợp lệ | Coverage % |
|---|---|---|---|---|---|---|---|
| v1 | 21 | 6 | 3 | 19 | 0 | 33 | **80.0%** |
| v2 | 29 | 1 | 0 | 38 | 0 | 43 | **98.3%** |

- v1: 103 condition AI sinh (5 prompt v1.0 + PR-A2-EP v1.1) → 82 giữ/sửa; 19 trùng, 2 ngoài phạm vi (KB-02 phụ phí cồng kềnh).
- v2: PR-A2-V2 v2.0 sinh 44 → 25 giữ (15 lấp phần thiếu, 10 Extra hợp lệ), 19 trùng với v1.
- Bộ v2 cuối: **107 condition**, 5/5 kỹ thuật – EP 54, BVA 28, State transition 10, Decision table 10, Pairwise 5.
- Ngưỡng lab: v2 ≥ 70% → **đạt** (98.3%). Mọi REQ ưu tiên Cao có ≥ 1 condition.

## Đối chiếu từng condition benchmark
| Benchmark | REQ | Condition benchmark | v1 | Condition v1 khớp | v2 | Condition v2 bổ sung |
|---|---|---|---|---|---|---|
| TC-01 | REQ-SF-01 | Thêm 1 sản phẩm còn hàng vào giỏ | Match | v1-EP11-07 | Match | – |
| TC-02 | REQ-SF-01 | Thêm cùng sản phẩm lần 2 → cộng dồn số lượng | Miss | – | Match | v2-V2-01 |
| TC-03 | REQ-SF-02 | Sản phẩm hết hàng không thêm được | Match | v1-EP11-08 | Match | – |
| TC-04 | REQ-SF-03 | Số lượng = 0 | Match | v1-BVA-01 | Match | – |
| TC-05 | REQ-SF-03 | Số lượng = 1 | Match | v1-BVA-02 | Match | – |
| TC-06 | REQ-SF-03 | Số lượng = 10 | Match | v1-BVA-03 | Match | – |
| TC-07 | REQ-SF-03 | Số lượng = 11 | Match | v1-BVA-04 | Match | – |
| TC-08 | REQ-SF-03 | Số lượng âm / ký tự / số thập phân | Miss | – | Match | v2-V2-04, v2-V2-05, v2-V2-06 |
| TC-09 | REQ-SF-04 | Đổi số lượng → tổng tính lại đúng | Match | v1-EP11-09 | Match | – |
| TC-10 | REQ-SF-04 | Xóa dòng cuối → giỏ rỗng, tổng = 0 | Partial | v1-EP11-10 | Match | v2-V2-02 |
| TC-11 | REQ-SF-06 | Số lượng 19 / 20 / 21 – giảm 5% (ghi mâu thuẫn với SF-03) | Partial | v1-BVA-05, v1-BVA-06 | Match | v2-V2-16 |
| TC-12 | REQ-SF-07 | Giỏ giữ nguyên sau đăng xuất/đăng nhập | Match | v1-ST-01 | Match | – |
| TC-13 | REQ-SF-10 | Không thể sang bước sau khi bước trước chưa hợp lệ | Match | v1-ST-02, v1-ST-04, v1-ST-06 | Match | – |
| TC-14 | REQ-SF-11 | Khách chưa đăng nhập ở bước 2 thấy form đăng nhập/đăng ký | Match | v1-EP11-12 | Match | – |
| TC-15 | REQ-SF-12 | Thiếu từng trường bắt buộc của địa chỉ (5 trường) | Match | v1-EP-08, v1-EP-09, v1-EP-10, v1-EP-11, v1-EP-12 | Match | – |
| TC-16 | REQ-SF-14 | Thanh toán thành công → mã hóa đơn duy nhất, hiện trong mục Hóa đơn | Partial | v1-EP11-13 | Match | v2-V2-03 |
| TC-17 | REQ-SF-15 | Ngưỡng miễn phí vận chuyển 499.999 / 500.000 (ghi mâu thuẫn 300.000 vs 500.000) | Match | v1-BVA-09, v1-BVA-10 | Match | – |
| TC-18 | REQ-SF-20 | Chuyển khoản: số tài khoản có chữ cái → lỗi | Match | v1-EP-18 | Match | – |
| TC-19 | REQ-SF-21 | COD với đơn 5.000.000 / 5.000.001 | Match | v1-BVA-11, v1-BVA-12 | Match | – |
| TC-20 | REQ-SF-22 | Thẻ: định dạng số thẻ sai | Match | v1-EP-22 | Match | – |
| TC-21 | REQ-SF-22 | Thẻ: ngày hết hạn tháng trước / tháng hiện tại | Partial | v1-EP-23, v1-EP-24 | Match | v2-V2-29, v2-V2-30 |
| TC-22 | REQ-SF-22 | Thẻ: CVV 2 / 3 / 4 / 5 chữ số | Match | v1-BVA-13, v1-BVA-14, v1-BVA-15, v1-BVA-16 | Match | – |
| TC-23 | REQ-SF-23 | Trả góp: chọn từng kỳ hạn 3/6/9/12; đơn dưới ngưỡng (ghi thiếu ngưỡng) | Partial | v1-DT-11, v1-DT-12, v1-EP-28, v1-EP-29 | Match | v2-V2-31, v2-V2-32, v2-V2-33, v2-V2-34 |
| TC-24 | REQ-SF-24 | Thẻ quà tặng: mã/xác thực rỗng hoặc sai | Partial | v1-BVA-17, v1-EP-32 | Partial | v2-V2-43 |
| TC-25 | REQ-SF-30 | Chỉ thấy hóa đơn của chính mình | Match | v1-EP11-15 | Match | – |
| TC-26 | REQ-SF-31 | Đổi mã hóa đơn trên URL/API → API trả 403 (UI không hiển thị dữ liệu) | Match | v1-EP11-16 | Match | – |
| TC-27 | REQ-SF-32 | Mật khẩu thiếu từng nhóm ký tự / 7 vs 8 ký tự | Match | v1-BVA-19, v1-BVA-20, v1-EP-35, v1-EP-36, v1-EP-37, v1-EP-38 | Match | – |
| TC-28 | REQ-API-02 | API thiếu/sai token → 401 | Match | v1-EP11-03 | Match | – |
| TC-29 | REQ-API-03 | API dữ liệu sai kiểu/vượt giới hạn → 4xx, không 5xx | Match | v1-EP11-05 | Match | – |
| TC-30 | REQ-NF-01 | Sau thanh toán chỉ hiển thị 4 số cuối thẻ | Miss | – | Match | v2-V2-44 |

## Condition thiếu sau v2
- **TC-24 (Partial):** đã có mã thẻ quà tặng sai (v1-EP-32, v1-BVA-17) và mã xác thực để trống (v2-V2-43); **chưa có "mã xác thực sai"**.

## Phân tích nguyên nhân thiếu ở v1 → cải tiến v2
| Nguyên nhân | Benchmark bị ảnh hưởng | Cải tiến trong PR-A2-V2 v2.0 |
|---|---|---|
| Prompt v1 không yêu cầu chuyển trạng thái lặp lại / về rỗng / kết quả ở màn hình khác | TC-02, TC-10, TC-16 | Mục 1 của prompt v2 |
| Chỉ xét lớp/biên, không xét dữ liệu sai kiểu; EP-02 (có ví dụ số âm) bị loại trùng với BVA-01 | TC-08 | Mục 2 (số âm, chữ, thập phân) |
| BVA chỉ 2 giá trị/biên; ngày tháng chỉ ở mức lớp | TC-11, TC-21 | Mục 3 (dưới/tại/trên; tháng trước/hiện tại) |
| Decision table gộp kỳ hạn | TC-23 | Mục 4 (mỗi giá trị liệt kê 1 condition) |
| Bỏ qua trường phụ bắt buộc | TC-24 | Mục 5 (mã phụ/mã xác thực) |
| Phạm vi v1 chỉ SRS mục 3–4 | TC-30 (REQ-NF-01) | Mở thêm mục 5 |

## Extra hợp lệ (không cộng coverage)
Condition có căn cứ SRS/KB nhưng không có trong benchmark: API giỏ hàng (REQ-API-01), 403 tài nguyên người khác (REQ-API-02), API hóa đơn (REQ-API-04), pairwise REQ-SF-13, decision table phí vận chuyển REQ-SF-15 (cả 2 phương án RV-04), biên 300.000đ/300.001đ/500.001đ, COD 4.999.999đ, Mua trước trả sau 3.000.000đ/3.000.001đ, để trống từng trường chuyển khoản/thẻ, REQ-SF-05/16 (chờ BA).
