#!/usr/bin/env python3
"""Bấm giờ RP – ghi raw log thời gian NGAY LÚC LÀM (protocol 06_RP_Change_Request: không ước lượng, không điền bù).

Chỉ ghi dấu thời gian theo đồng hồ máy, không đụng nội dung tác vụ. Raw log là file append-only:
không sửa dòng cũ – ghi sai thì dùng lệnh `fix` để thêm dòng đính chính có lý do.

Cách dùng (chạy từ thư mục gốc repo):
  python RP/tools/rp_timer.py start  A1 "Review yêu cầu SAOMAI10"     # bắt đầu tác vụ
  python RP/tools/rp_timer.py pause  A1 "Chờ BA trả lời câu hỏi Q1"   # gián đoạn ngoài tầm kiểm soát
  python RP/tools/rp_timer.py resume A1
  python RP/tools/rp_timer.py stop   A1 --ok yes --note "6 phát hiện có trích dẫn"   # kết thúc + tự đánh giá đạt/không
  python RP/tools/rp_timer.py fix    A1 "Lý do đính chính ..."         # dòng đính chính (không sửa dòng cũ)
  python RP/tools/rp_timer.py void   A1 "Lý do hủy lần đo ..."        # hủy lần đo trước (giữ nguyên dòng cũ), cho phép start lại
  python RP/tools/rp_timer.py status                                  # xem tác vụ đang chạy
  python RP/tools/rp_timer.py summary                                 # phút làm thực tế (đã trừ gián đoạn)

Mã tác vụ: A1..A5 (Baseline – bộ A), B1..B5 (After – bộ B).
"""
import csv, sys, argparse, datetime as dt
from pathlib import Path

LOG = Path(__file__).resolve().parent.parent / "raw_time_log.csv"
FIELDS = ["timestamp", "task", "event", "method", "detail", "ok"]
TASKS = {f"A{i}" for i in range(1, 6)} | {f"B{i}" for i in range(1, 6)}


def now():
    return dt.datetime.now().astimezone().isoformat(timespec="seconds")


def rows():
    if not LOG.exists():
        return []
    with LOG.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def state(task):
    ev = [r["event"] for r in rows() if r["task"] == task and r["event"] != "fix"]
    if not ev or ev[-1] == "void":
        return None   # chưa đo, hoặc lần đo trước đã bị hủy (void) → được start lại
    return ev[-1]


def voids(task):
    return sum(1 for r in rows() if r["task"] == task and r["event"] == "void")


def write(task, event, detail="", ok=""):
    new = not LOG.exists()
    with LOG.open("a", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        if new:
            w.writeheader()
        r = {"timestamp": now(), "task": task, "event": event,
             "method": "Baseline" if task.startswith("A") else "After", "detail": detail, "ok": ok}
        w.writerow(r)
    print(f"{r['timestamp']}  {task}  {event}  {detail}  {ok}".rstrip())


def minutes(task):
    t0 = None; total = 0.0; paused = 0.0; p0 = None
    for r in rows():
        if r["task"] != task:
            continue
        t = dt.datetime.fromisoformat(r["timestamp"])
        if r["event"] == "void":
            t0 = None; total = 0.0; paused = 0.0; p0 = None   # chỉ tính lần đo sau lần void cuối
        elif r["event"] == "start":
            t0 = t
        elif r["event"] == "pause":
            p0 = t
        elif r["event"] == "resume" and p0:
            paused += (t - p0).total_seconds(); p0 = None
        elif r["event"] == "stop" and t0:
            total = (t - t0).total_seconds() - paused
    return round(total / 60, 1)


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # PowerShell/cmd trên Windows
    except Exception:
        pass
    ap =argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["start", "pause", "resume", "stop", "fix", "void", "status", "summary"])
    ap.add_argument("task", nargs="?")
    ap.add_argument("detail", nargs="?", default="")
    ap.add_argument("--ok", choices=["yes", "no"], help="stop: tác vụ đạt tiêu chí chấm (tự đánh giá; mentor chấm lại)")
    ap.add_argument("--note", default="")
    a = ap.parse_args()

    if a.cmd in ("status", "summary"):
        seen = []
        for r in rows():
            if r["task"] not in seen:
                seen.append(r["task"])
        for t in seen:
            v = voids(t)
            print(f"{t}: trạng thái={state(t)}  phút_làm={minutes(t) if state(t) == 'stop' else '-'}" + (f"  (đã hủy {v} lần đo trước)" if v else ""))
        return
    if a.task not in TASKS:
        sys.exit(f"Mã tác vụ phải là A1..A5 hoặc B1..B5 (nhận: {a.task})")
    s = state(a.task)
    if a.cmd == "start":
        if s is not None:
            sys.exit(f"{a.task} đã có start – không bấm lại; nếu lần đo trước không hợp lệ, dùng 'void' (có lý do) rồi start lại")
        running = [t for t in TASKS if state(t) in ("start", "resume", "pause")]
        if running:
            sys.exit(f"Đang có tác vụ chưa stop: {running} – stop trước (mỗi lúc chỉ 1 tác vụ)")
        write(a.task, "start", a.detail)
    elif a.cmd == "pause":
        if s not in ("start", "resume"):
            sys.exit(f"{a.task} không đang chạy (trạng thái {s})")
        if not a.detail:
            sys.exit("pause cần ghi lý do gián đoạn")
        write(a.task, "pause", a.detail)
    elif a.cmd == "resume":
        if s != "pause":
            sys.exit(f"{a.task} không đang tạm dừng (trạng thái {s})")
        write(a.task, "resume", a.detail)
    elif a.cmd == "stop":
        if s not in ("start", "resume"):
            sys.exit(f"{a.task} không đang chạy (trạng thái {s})")
        if not a.ok:
            sys.exit("stop cần --ok yes|no (tác vụ có đạt tiêu chí chấm không)")
        write(a.task, "stop", a.note or a.detail, a.ok)
        print(f"→ {a.task}: {minutes(a.task)} phút làm thực tế (đã trừ gián đoạn). Commit raw log ngay.")
    elif a.cmd == "void":
        if s in ("start", "resume", "pause"):
            sys.exit(f"{a.task} đang chạy – stop trước rồi mới void")
        if s is None:
            sys.exit(f"{a.task} chưa có lần đo nào để hủy")
        if not a.detail:
            sys.exit("void cần ghi lý do hủy")
        write(a.task, "void", a.detail)
        print(f"→ Lần đo trước của {a.task} không tính (dòng cũ giữ nguyên trong log). Có thể start lại.")
    elif a.cmd == "fix":
        if not a.detail:
            sys.exit("fix cần ghi lý do đính chính")
        write(a.task, "fix", a.detail)


if __name__ == "__main__":
    main()
