# RP – Dự án thực hành CR-01 (SAOMAI10 → điểm thưởng)

| Bài | Sản phẩm | Trạng thái |
|---|---|---|
| RP-1 | `kickoff.md` (protocol, mentor xác nhận), `raw_time_log.csv` + `T06_KPI_AAT.csv` (Baseline), `setA/` | Đã chuẩn bị – chờ kick-off |
| RP-2 | `workflow/WORKFLOW.md`, `workflow/trial_log.md`, `workflow/prompts/`, `prompt_record.md`, `raw_ai_output/`; khung `setB/` | Khung v0.1 – chờ chốt công cụ AI, soạn prompt, chạy thử |
| RP-3 | `review_RP3.md` (biên bản mentor) + PR "RP workflow v1" được approve | Chưa |
| RP-4 | `workflow/WORKFLOW.md` (frozen), `setB/`, T06 (After) | Chưa |
| RP-5 | `T13_RP_Report.md`, evidence index (E-RP-xx) | Chưa |

## Bấm giờ
```powershell
python RP/tools/rp_timer.py start A1 "Review yêu cầu SAOMAI10"
python RP/tools/rp_timer.py stop  A1 --ok yes --note "…"
python RP/tools/rp_timer.py summary
```
Raw log: `RP/raw_time_log.csv` – append-only, commit ngay sau mỗi tác vụ.

## Tác vụ 4 – chạy script trên 2 bản
Đặt script dưới `tests/rp/` → GitHub Actions → **rp-two-versions** → Run workflow → nhập đường dẫn spec.
Job `R0-v4` (Docker sprint4) và `R1-current` (Docker sprint5); retries = 0.
