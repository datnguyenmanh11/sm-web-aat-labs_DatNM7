"""Import A3-2 test cases into GitHub Projects (v2) "SM-WEB Test Cases" with the gh CLI.

Before running (once): gh auth login   and   gh auth refresh -s project
Run from the repo root:   python scripts/import_tc_to_project.py
Optional: --owner <org>   (default @me)   --csv A3-2/A3_GitHub_Projects_Import.csv   --dry-run
Reads columns title,tc_id,req_id,priority,status; creates the project and the custom fields
TC ID (text), REQ (text), Priority (single select) if they are missing, then one draft item per row
and fills TC ID / REQ / Priority / Status. Re-running skips TC IDs that already exist in the project.
"""
import argparse, csv, json, subprocess, sys

TITLE = "SM-WEB Test Cases"


def gh(*args):
    r = subprocess.run(["gh", *args], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        sys.exit(f"gh {' '.join(args[:3])} … failed:\n{r.stderr.strip()}")
    return r.stdout


def ghj(*args):
    return json.loads(gh(*args, "--format", "json"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--owner", default="@me")
    ap.add_argument("--csv", default="A3-2/A3_GitHub_Projects_Import.csv")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    rows = list(csv.DictReader(open(a.csv, encoding="utf-8-sig")))
    print(f"{len(rows)} dòng trong {a.csv}")
    if a.dry_run:
        for r in rows[:5]: print(r)
        return
    own = ["--owner", a.owner]
    proj = next((p for p in ghj("project", "list", *own, "--limit", "100")["projects"] if p["title"] == TITLE), None)
    if not proj:
        proj = ghj("project", "create", *own, "--title", TITLE)
        print("Đã tạo project", proj["url"])
    num, pid = str(proj["number"]), proj["id"]
    prios = sorted({r["priority"] for r in rows})
    fields = {f["name"]: f for f in ghj("project", "field-list", num, *own)["fields"]}
    for name, kind in [("TC ID", "TEXT"), ("REQ", "TEXT"), ("Priority", "SINGLE_SELECT")]:
        if name not in fields:
            extra = ["--single-select-options", ",".join(prios)] if kind == "SINGLE_SELECT" else []
            gh("project", "field-create", num, *own, "--name", name, "--data-type", kind, *extra)
    fields = {f["name"]: f for f in ghj("project", "field-list", num, *own)["fields"]}
    opt = lambda f, v: next(o["id"] for o in fields[f]["options"] if o["name"] == v)
    done = {(i.get("title") or "").split(" ")[0] for i in ghj("project", "item-list", num, *own, "--limit", "500")["items"]}
    status_map = {"Todo": "Todo", "In Progress": "In Progress", "Done": "Done"}
    for r in rows:
        if r["tc_id"] in done:
            print("bỏ qua (đã có):", r["tc_id"]); continue
        item = ghj("project", "item-create", num, *own, "--title", r["title"], "--body", f"{r['tc_id']} | {r['req_id']} | A3-2/reviewed/T02_Test_Case.csv")
        base = ["project", "item-edit", "--id", item["id"], "--project-id", pid]
        gh(*base, "--field-id", fields["TC ID"]["id"], "--text", r["tc_id"])
        gh(*base, "--field-id", fields["REQ"]["id"], "--text", r["req_id"])
        gh(*base, "--field-id", fields["Priority"]["id"], "--single-select-option-id", opt("Priority", r["priority"]))
        gh(*base, "--field-id", fields["Status"]["id"], "--single-select-option-id", opt("Status", status_map.get(r["status"], "Todo")))
        print("ok", r["tc_id"])
    print("Xong:", proj.get("url") or f"https://github.com/users/<you>/projects/{num}")


if __name__ == "__main__":
    main()
