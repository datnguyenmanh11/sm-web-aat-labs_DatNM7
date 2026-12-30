# G3 – Review mini-SRS REQ-REG (nhiệm vụ 1)



## 1. Lỗi yêu cầu
| ID | REQ | Loại | Mô tả | Severity | Quyết định HV (Giữ/Sửa/Loại) + lý do |
|---|---|---|---|---|---|
| RG-01 | Chung | Thiếu | Mini-SRS không ghi mức ưu tiên/critical cho REQ nào → không xác định được REQ critical bắt buộc phủ. | High | Sửa: severity Major → High (HV đánh giá lại); nội dung giữ |
| RG-02 | Chung | Thiếu | REG-01, 03, 04, 05 không có tiêu chí chấp nhận: khi vi phạm hệ thống làm gì (chặn đăng ký? thông báo gì, ở đâu?). Chỉ REQ-SF-32 có. | High | Sửa: severity Major → High (HV đánh giá lại); nội dung giữ |
| RG-03 | REG-01 | Mơ hồ | "Họ tên" là 1 trường hay tách họ/tên? "Địa chỉ" gồm những thành phần nào? UAT tách First/Last name và địa chỉ gồm Country, Postal code, House number, Street, City, State – tất cả bắt buộc. | High | Sửa: severity Minor → High (HV đánh giá lại); nội dung giữ |
| RG-04 | REG-01 | Thiếu | Không quy định định dạng/độ dài từng trường (điện thoại chỉ chữ số hay cho phép +, (), -; email hợp lệ ra sao; độ dài tối đa). UAT: UI chỉ cho chữ số ở phone, API cho phép +()-. và 7–24 ký tự; họ ≤ 20, tên ≤ 40 ký tự. | High | Sửa: severity Minor → High (HV đánh giá lại); nội dung giữ |
| RG-05 | REG-02 | Mơ hồ | REQ-SF-32 không định nghĩa "ký tự đặc biệt" (tập ký tự nào? khoảng trắng, Unicode có tính?) và không có độ dài tối đa. | High | Sửa: severity Minor → High (HV đánh giá lại); nội dung giữ |
| RG-06 | REG-02 | Mâu thuẫn (với UAT) | UAT còn từ chối mật khẩu đã lộ trong data breach (`uncompromised()`), SRS không có quy tắc này → mật khẩu hợp lệ theo SRS (vd mật khẩu phổ biến) có thể bị UAT từ chối. | High | Sửa: severity Major → High (HV đánh giá lại); nội dung giữ |
| RG-07 | REG-02 | Mâu thuẫn | Mật khẩu là yêu cầu bảo mật nhưng REQ-SF-32 ưu tiên "Trung bình" – không rõ REG-02 có được coi là critical hay không. | High | Sửa: severity Minor → High (HV đánh giá lại); nội dung giữ |
| RG-08 | REG-03 | Mơ hồ | "Không trùng": so sánh có phân biệt hoa/thường, có bỏ khoảng trắng đầu/cuối không? Thông báo lỗi có làm lộ việc email đã tồn tại (account enumeration) hay phải chung chung? | High | Sửa: severity Major → High (HV đánh giá lại); nội dung giữ |
| RG-09 | REG-04 | Mơ hồ | Không rõ cách tính "đủ 18 tuổi": so với ngày nào (ngày đăng ký, theo múi giờ nào), người có sinh nhật 18 đúng hôm nay có đạt không, sinh ngày 29/02. UAT dùng `before:(hôm nay − 18 năm)` (strict) → người tròn 18 tuổi đúng hôm nay bị từ chối. | High | Sửa: severity Critical → High (HV đánh giá lại); nội dung giữ |
| RG-10 | REG-04 | Mâu thuẫn (với UAT) | UAT còn chặn khách "younger than 75 years old" (giới hạn tuổi trên) – không có trong SRS. Ngày sinh tương lai cũng không được SRS nói tới. | High | Sửa: severity Major → High (HV đánh giá lại); nội dung giữ |
| RG-11 | REG-05 | Không kiểm thử được | "Nhanh chóng" không định lượng (bao nhiêu giây/phút, đo từ lúc nào); không nói nội dung email, gửi tới địa chỉ nào, gửi lỗi thì đăng ký có bị hủy không. UAT không có hộp thư để kiểm chứng. | High | Sửa: severity Critical → High (HV đánh giá lại); nội dung giữ |

## 2. Câu hỏi làm rõ gửi BA
| ID | Câu hỏi |
|---|---|
| RG-01 | REQ-REG nào là critical/ưu tiên Cao? |
| RG-02 | Với từng REQ, khi vi phạm: chặn đăng ký và hiển thị thông báo nào, tại trường nào? |
| RG-03 | Danh sách chính xác các trường của "họ tên" và "địa chỉ"; trường nào bắt buộc? |
| RG-04 | Định dạng và độ dài cho phép của điện thoại, email, họ tên? |
| RG-05 | "Ký tự đặc biệt" gồm những ký tự nào? Có độ dài tối đa của mật khẩu không? |
| RG-06 | Có áp dụng quy tắc chặn mật khẩu đã lộ (như UAT) không? Nếu có, bổ sung vào SRS. |
| RG-07 | REG-02 có được nâng ưu tiên lên Cao vì là yêu cầu bảo mật? |
| RG-08 | So sánh email có phân biệt hoa/thường, có trim không? Thông báo khi trùng là gì? |
| RG-09 | "Đủ 18 tuổi" tính đến ngày nào, theo múi giờ nào? Tròn 18 đúng hôm nay có được đăng ký? Quy tắc cho 29/02? |
| RG-10 | Có giới hạn tuổi tối đa (UAT: 75) và chặn ngày sinh tương lai không? |
| RG-11 | "Nhanh chóng" là trong bao lâu (vd ≤ 5 phút)? Nội dung email, cách kiểm chứng trên môi trường test? |

## 3. Phần output AI đã sửa/loại
- Giữ nội dung cả 11/11 lỗi AI đề xuất; không loại lỗi nào.
- Sửa severity cả 11 lỗi thành High (AI đề xuất 2 Critical, 5 Major, 4 Minor) – HV đánh giá lại.
- 11/11 câu hỏi làm rõ giữ nguyên.
- Lưu ý: phần đối chiếu UAT (RG-06, RG-09, RG-10) dựa trên mã nguồn công khai, chưa kiểm hộp đen.
