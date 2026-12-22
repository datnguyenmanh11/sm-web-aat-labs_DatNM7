# Prompt record – A6-3

> Theo mục 1.7 Lab Guide. Lab này **không gọi Gemini**. Trợ lý AI Claude hỗ trợ trong hội thoại. Theo LevelUp, có dùng AI hỗ trợ tính KPI thì vẫn ghi prompt record và tự kiểm tra lại số.

| # | Prompt ID + version | Model + tham số | Input (nguồn) | Raw output (đường dẫn) | Nguồn kiểm chứng | Quyết định giữ/sửa/loại | Lý do | Thời gian (+07) |
|---|---|---|---|---|---|---|---|---|
| 1 | (hội thoại, không có ID) "Dựng lại mốc thời gian thật từ commit/CI/notebook, bỏ số ước lượng, điền T06 17 cột" | Trợ lý AI Claude (Opus 5.5) | `A2-3/`, `A3-2/`, `A4-3/`, `A7-3/`, `A5-3/` (time_log, llm_calls, decision log, coverage), `git log`, `gh run list` | Không có raw riêng: số được tính bằng script và ghi thẳng vào `A6-3/T06_KPI_AAT.csv`; mốc thời gian ở `A6-3/evidence/timeline_sources.md` | File nguồn tại commit được link trong `source_link`; định nghĩa KPI 05b mục A6-1; acceptance rate theo định nghĩa 1.4 | Giữ (học viên duyệt hướng làm lúc 20:56) | Mỗi số đối chiếu lại với file nguồn: decision log đếm 28/8/3/1; coverage đếm 21/6/3 (v1) và 29/1/0 (v2) từ bảng `coverage_summary.md`; phút tính bằng hiệu hai mốc thời gian | 2026-12-22 20:56–21:05 |
| 2 | (hội thoại) "Nâng prompt library v1 → v2 đủ cột T05" | Trợ lý AI Claude (Opus 5.5) | `prompts/PROMPT_LIBRARY.md` v1, script prompt trong `*/notebook/`, prompt_record các lab | – (sửa trực tiếp `prompts/PROMPT_LIBRARY.md`) | prompt_record, decision log, coverage_summary, RCA_Worksheet của từng lab | Giữ, có sửa | Sửa số đếm PR-A2 v1 (66 giữ/sửa, không phải 64). Ngày Deprecated của PR-F2-02 ghi theo ngày quyết định thật (2026-12-22), không lùi về 12-05 | 2026-12-22 21:00–21:05 |

## Phần AI sinh đã sửa (nếu có)
- Nháp prompt library ghi "87 sinh → 64 giữ". Đếm lại theo prompt record A2-3 được 24 + 20 + 10 + 7 + 5 = 66, nên đã sửa.
- Nháp ghi PR-F2-02 Deprecated ngày 2026-12-05. Quyết định thực tế đưa ra ở A6-3, nên đã sửa thành 2026-12-22.
