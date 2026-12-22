# A6-3 – Diễn giải KPI (DatNM7)

Nguồn số liệu: `A6-3/T06_KPI_AAT.csv`. Mỗi dòng có công thức và link file/commit/CI run. Mốc thời gian lấy từ `A6-3/evidence/timeline_sources.md` (git log, `gh run list`, log gọi AI của notebook).

**Quy tắc lấy thời gian trong lab này:**
- Chỉ dùng mốc có thật: giờ commit, giờ CI run, `gen_time` hoặc `*_llm_calls.csv` do notebook ghi tự động, giờ ghi trực tiếp lúc làm ở A5-3.
- Các số ghi "Ước lượng" trong `time_log.csv` của A2-3, A3-2, A4-3, A7-3 **không dùng**.
- Phần không có mốc thì ghi "không có log – không tính".

## Bảng tóm tắt
| KPI | Giá trị | Phạm vi |
|---|---|---|
| Design time (A2-3) | 27,1 phút / 107 condition = **0,25 phút/condition** | 15:09:56 → 15:37:00, cận dưới |
| Design time (A3-2) | 15,3 phút / 39 TC = **0,39 phút/TC** | 15:52:20 → 16:07:39, cận dưới (cận trên 30,7 phút nếu tính từ commit A2-3) |
| Automation time (A4-3) | 91,9 phút / 10 TC = **9,19 phút/TC** | 2 đoạn có mốc CI, trừ khoảng nghỉ 17:49–20:28; cận dưới |
| Automation time (A7-3) | **không tính** | Không có mốc start thật |
| Defect analysis time (A5-3) | 106 phút / 5 lỗi = **21,2 phút/lỗi** (15–29 phút/lỗi) | Giờ thật |
| Benchmark coverage (A2-3) | v1 **80,0%** → v2 **98,3%** | (Match + 0,5 × Partial) / 30 |
| Acceptance rate (A3-2) | **90,0%** (36/40) | Sửa lớn 3 và Loại 1 không tính |

## Xu hướng
1. **Chất lượng thiết kế tăng rõ từ v1 lên v2.**
   - Coverage tăng từ 80,0% (21 Match, 6 Partial, 3 Miss) lên 98,3% (29 Match, 1 Partial, 0 Miss) trên cùng bộ benchmark 30 condition.
   - v2 vượt cả ngưỡng lab (≥ 70%) lẫn chuẩn G3/RP (≥ 90%).
   - Phần tăng đến từ một prompt mới (PR-A2-V2 v2.0) nhắm vào 6 mẫu hay bị bỏ sót. Cái giá là 19/44 condition v2 (43%) trùng với v1, làm tăng công review.
2. **Acceptance rate A3-2 đạt 90,0%** (28 giữ, 8 sửa nhỏ, 3 sửa lớn, 1 loại trên 40 TC AI sinh). Đây là **mốc acceptance rate cho RP-1** theo protocol A6-1.
3. **Defect analysis time trung bình 21,2 phút/lỗi.**
   - 2 lỗi ở bước Payment (BUG-A5-04/05) chỉ mất 15 phút.
   - Lỗi đầu tiên (BUG-A5-01) mất 29 phút, vì nó gánh thêm thời gian thiết lập: mở 2 bản, chờ học viên đăng nhập with-bugs khoảng 4 phút.
4. **Automation time 9,19 phút/TC là KPI thời gian lớn nhất.** Trong 91,9 phút có khoảng 35 phút chờ 2 lần stability-10x (mỗi lần khoảng 17,6 phút). Phần còn lại chủ yếu là sự cố môi trường: Cloudflare chặn runner, image Docker chỉ có ARM, một test flaky do postcode lookup. Không phải viết test.
5. **Cách đọc KPI thời gian của A2-3 và A3-2:** 0,25 phút/condition và 0,39 phút/TC **chỉ là thời gian từ lần gọi AI đầu tiên đến commit**. Không gồm thời gian chuẩn bị prompt, đọc tài liệu và chọn condition, vì các bước này không có log.

## Sai lệch đo
- **Ước lượng ở các lab trước:** time_log của A2-3, A3-2, A4-3 và A7-3 có nhiều dòng "Ước lượng" (không bấm giờ). Mình đã bỏ toàn bộ và dựng lại từ mốc commit/CI/log AI. Hệ quả:
  - Ba KPI thời gian A2-3, A3-2, A4-3 là **cận dưới**: thiếu thời gian trước mốc đầu tiên.
  - A7-3 **không tính được**.
  - Bài học cho RP: bấm giờ start/end thật ngay khi làm, như đã làm ở A5-3.
- **Tác vụ không tương đương với cách làm thông thường:** ở A2-3, A3-2, A4-3, A5-3 có trợ lý AI Claude cùng làm (đề xuất review, viết code, thao tác trình duyệt), ngoài Gemini. Vì vậy thời gian thấp hơn nhiều so với một tester làm một mình, kể cả có Gemini. Không thể dùng các số này làm "After" để so với Baseline.
- **Thời gian chờ CI lẫn vào automation time:** khoảng 35/91,9 phút là chờ runner. Đổi runner hay số lần chạy sẽ làm KPI đổi mà không phản ánh năng suất.
- **Thời gian chồng lấn ở A5-3:** 5 lỗi làm xen kẽ (thu bằng chứng cả 5 trước, theo khuyến nghị lab). Tổng theo từng lỗi là 106 phút, trong khi cả phiên chỉ kéo dài 29 phút (20:16–20:45). KPI "phút/lỗi" theo định nghĩa protocol vì vậy **cao hơn** công sức thật.
- **Cỡ mẫu nhỏ và hiệu ứng học:**
  - Mỗi KPI chỉ có 1 lần đo: 1 feature, 5 lỗi, 10 TC.
  - Coverage v2 được làm **sau khi** đã thấy kết quả đối chiếu benchmark v1. Prompt v2 có thể "học theo đáp án", nên 98,3% có thể không lặp lại trên feature khác.
- **Không cherry-pick:**
  - Giữ cả kết quả xấu: stability lần 1 chỉ 6/10 (run 47509798435); acceptance rate của AI ở RCA chỉ 33% (PR-A5-01).
  - Giữ dòng A7-3 với ghi chú "không tính" thay vì bỏ đi.

## Kết luận
- Đủ 5 KPI theo protocol A6-1, và mỗi số đều truy được về file, commit hoặc CI run.
- Hai KPI chất lượng (coverage 98,3%, acceptance rate 90,0%) đạt và vượt ngưỡng.
- Ba KPI thời gian là cận dưới và chịu ảnh hưởng của trợ lý AI và thời gian chờ CI.
- **Không kết luận "AI giúp tăng năng suất X%" từ dữ liệu lab này.** Chưa có Baseline đo theo cùng protocol trên tác vụ tương đương. So sánh After/Baseline (Productivity ≥ 1,20) sẽ làm ở RP, với giờ bấm thật cho cả hai phía.
