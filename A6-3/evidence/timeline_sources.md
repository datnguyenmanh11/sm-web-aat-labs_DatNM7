# A6-3 – Nguồn mốc thời gian (lấy ngày 2026-12-22 bằng git log và gh run list)

Giờ địa phương +07. Lệnh: `git log --format='%h %ad %s' --date=format-local:'%Y-%m-%d %H:%M:%S'`, `gh run list --json databaseId,workflowName,createdAt,updatedAt,conclusion,headSha`.

## Commit
```
8df8c4f 2026-12-05 15:37:00 [submit A2-3] A2-3: condition v1 (80,0%) + v2 (98,3%) so benchmark, 107 condition 5/5 kỹ t
bba6cb1 2026-12-05 16:07:39 A3-2 phần 1: 39 TC sau review (40 AI sinh), decision log, test data giả, traceability, f
c523849 2026-12-05 16:34:48 [submit A3-2] A3-2: 39 TC sau review (40 AI sinh), acceptance rate 90,0%, test data giả, t
7b67372 2026-12-05 16:50:48 A4-3: starter Playwright U08 + POM/fixture + 10 TC UI (Giỏ hàng & Checkout), chờ CI sta
7ea4bf9 2026-12-05 16:51:17 A4-3: sửa lỗi YAML stability-10x.yml của starter (flow mapping chứa ${{ }})
4fede27 2026-12-05 17:29:19 A4-3: CI dựng Toolshop Docker (hosted bị Cloudflare chặn runner); TC-SF12-01/02 xóa t
cc3c118 2026-12-05 20:28:27 A4-3: sửa flaky TC-SF12-01/02 – chờ postcode lookup (debounce 300 ms) kết thúc trư
5f4ddbd 2026-12-05 20:48:40 [submit A4-3] A4-3: 10 TC UI Playwright (POM + fixture), stability-10x 10/10 (retries 0) tr�
cd0c616 2026-12-09 22:07:34 A7-3: API suite 20 logical TC (contract, negative, auth/BOLA) + workflow api-mutants (bản 
9e7a5c6 2026-12-09 22:09:26 A7-3: API-TC-18 dùng schema lỗi trường của /invoices (dạng {trường:[thông đi�
0a12be6 2026-12-09 22:12:16 [submit A7-3] A7-3: API suite 20 logical TC – bản chuẩn xanh 24/24, mutant M1–M5 đ�
fec6ac7 2026-12-22 20:49:01 [submit A5-3] A5-3: RCA 5 lỗi Giỏ hàng & Checkout (with-bugs) – 5 bug report EN (3 Ma
```

## CI run (UTC; +7 giờ = giờ địa phương)
```
47506333893	stability-10x	2026-12-05T09:50:51Z	2026-12-05T09:50:51Z	failure	7b67372
47506334986	playwright	2026-12-05T09:50:52Z	2026-12-05T09:54:28Z	failure	7b67372
47506375756	playwright	2026-12-05T09:51:20Z	2026-12-05T09:55:10Z	failure	7ea4bf9
47506846367	diag	2026-12-05T09:57:06Z	2026-12-05T09:57:51Z	success	0618c27
47506846295	playwright	2026-12-05T09:57:06Z	2026-12-05T10:00:53Z	failure	0618c27
47506961210	playwright	2026-12-05T09:58:35Z	2026-12-05T10:02:18Z	failure	7b4cd40
47506961227	diag	2026-12-05T09:58:35Z	2026-12-05T10:04:10Z	failure	7b4cd40
47507484222	playwright	2026-12-05T10:04:35Z	2026-12-05T10:08:19Z	failure	7186344
47507484232	diag	2026-12-05T10:04:35Z	2026-12-05T10:10:15Z	failure	7186344
47509399845	diag	2026-12-05T10:26:40Z	2026-12-05T10:28:28Z	failure	dce7f4f
47509399814	playwright	2026-12-05T10:26:40Z	2026-12-05T10:30:26Z	failure	dce7f4f
47509616757	playwright	2026-12-05T10:29:23Z	2026-12-05T10:31:03Z	success	4fede27
47509798435	stability-10x	2026-12-05T10:31:21Z	2026-12-05T10:48:59Z	failure	4fede27
47525192015	playwright	2026-12-05T13:28:31Z	2026-12-05T13:30:08Z	success	cc3c118
47525202351	stability-10x	2026-12-05T13:28:38Z	2026-12-05T13:46:11Z	success	cc3c118
47527018625	playwright	2026-12-05T13:48:44Z	2026-12-05T13:50:36Z	success	5f4ddbd
48332352825	api-mutants	2026-12-09T15:07:39Z	2026-12-09T15:08:53Z	failure	cd0c616
48332352823	playwright	2026-12-09T15:07:39Z	2026-12-09T15:09:42Z	failure	cd0c616
48332746983	api-mutants	2026-12-09T15:09:31Z	2026-12-09T15:10:43Z	success	9e7a5c6
48332747219	playwright	2026-12-09T15:09:31Z	2026-12-09T15:11:22Z	success	9e7a5c6
48333332160	playwright	2026-12-09T15:12:20Z	2026-12-09T15:14:15Z	success	0a12be6
```

## Log gọi AI của notebook (UTC)
```
A2-3/a2_llm_calls.csv:
time,provider,model,tokens_in,tokens_out,cost_usd_equiv
2026-12-05T08:10:09,gemini,gemini-3.5-flash-lite,2832,5504,0.0
2026-12-05T08:10:17,gemini,gemini-3.5-flash-lite,2850,3201,0.0
2026-12-05T08:10:21,gemini,gemini-3.5-flash-lite,2856,1933,0.0
2026-12-05T08:10:27,gemini,gemini-3.5-flash-lite,2852,1043,0.0
2026-12-05T08:10:30,gemini,gemini-3.5-flash-lite,2869,1107,0.0
2026-12-05T08:12:40,gemini,gemini-3.5-flash-lite,2997,2280,0.0
2026-12-05T08:32:40,gemini,gemini-3.5-flash-lite,3128,5398,0.0
A3-2/a3_llm_calls.csv:
time,provider,model,tokens_in,tokens_out,cost_usd_equiv
2026-12-05T08:52:26,gemini,gemini-3.5-flash-lite,4110,2435,0.0
2026-12-05T08:52:32,gemini,gemini-3.5-flash-lite,4170,2555,0.0
2026-12-05T08:52:39,gemini,gemini-3.5-flash-lite,3993,2406,0.0
2026-12-05T08:52:43,gemini,gemini-3.5-flash-lite,4133,1971,0.0
```
