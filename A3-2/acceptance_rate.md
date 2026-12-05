# A3-2 – Acceptance rate (định nghĩa 1.4)

| Tổng TC AI sinh | Giữ nguyên | Sửa nhỏ | Sửa lớn | Loại | Acceptance rate = (Giữ + Sửa nhỏ) / Tổng |
|---|---|---|---|---|---|
| 40 | 28 | 8 | 3 | 1 | (28 + 8) / 40 = **90,0%** |

- **Sửa nhỏ (8):** TC-SF03-01, TC-SF03-02 (bổ sung nội dung thông báo giới hạn 1–10 + tên sản phẩm); TC-SF23-03, TC-SF06-01, TC-SF06-02 (sửa note: căn cứ UAT, Open Question RV-01); TC-SF24-02 (đổi dữ liệu 15 → 17 ký tự để không trùng TC-SF24-01); TC-SF04-02, TC-SF14-01 (ghi cụ thể dữ liệu/thao tác). Không đổi bước, expected hoặc REQ.
- **Sửa lớn (3, không tính chấp nhận):** TC-SF10-01 (viết lại precondition/bước/expected vì mơ hồ); TC-SF13-01, TC-SF13-02 (bỏ phần phí vận chuyển khỏi expected; đổi địa chỉ AI sinh có tên phố thật sang địa chỉ hư cấu).
- **Loại (1):** TC-SF21-02, trùng lớp hợp lệ ≤ 5.000.000đ với TC-SF21-01 (quy tắc 1.3).
- Sau review còn **39 TC** trong `reviewed/T02_Test_Case.csv` (≥ 30).

Nguồn: `A3-2/A3_Review_Decision_Log.csv` (commit `[submit A3-2]`) · Link GitHub Projects: https://github.com/users/datnguyenmanh11/projects/1 (project "SM-WEB Test Cases", Public; 39 item, trường TC ID / REQ / Priority / Status; import bằng `scripts/import_tc_to_project.py`; ảnh: `evidence/github_projects_table_fields.png`)
