# Term 261 — Study Portals

All my KFUPM Term 261 course study portals in one repository, published with GitHub Pages.

**One page for everything: https://0xzhra.github.io/261/** — the course switcher (COE 202 · ISE 291 · MATH 201 · EE 201 · ENGL 214) opens each course inside the same page. The address stays `/261/` (a tag such as `#coe202` or `#engl214` remembers which course is open), and the page reopens the last course you used. A course only loads the first time you open it, so the page stays fast.

| Course | Folder |
|---|---|
| COE 202 — Digital Logic Design | [`COE202/`](COE202/) |
| MATH 201 — Calculus III | [`MATH201/`](MATH201/) |
| EE 201 — Electric Circuits | [`EE201/`](EE201/) |
| ISE 291 — Introduction to Data Science | [`ISE291/`](ISE291/) |
| ENGL 214 — Academic & Professional Communication (final exam bank) | [`ENGL214/`](ENGL214/) |

The ENGL 214 bank merges every past final and practice paper (T261, T192, T251, T202, grammar review, a student prep set and the APA 7 quiz) into 454 unique questions, each solved with an explanation. It is rebuilt from `ENGL214/tools/data/` with `python ENGL214/tools/build_bank.py`. The original papers and course material are in `ENGL214/originals/` and `ENGL214/material/`.

## Sync accounts (optional)

Everyone with the link can use every course; progress is saved in the browser. Anyone can also create a temporary account (Account button) to sync progress, saved questions, mock results and settings live across devices. An account lasts 1 to 4 weeks, can be extended in its last 3 days, and is deleted together with its synced copy the moment it expires (progress stays on each device). Backups can be downloaded and restored from the same panel.

The backend is a free-tier Cloudflare Worker with D1 and Durable Objects in [`backend/`](backend/) (see `backend/wrangler.toml`). The old per-course pages now forward to the matching course here; the original pages are kept as `classic.html` in each folder.

Each folder keeps the full commit history of the course's original repository (the separate COE202, Math201 and EE201 repos have been merged in here and retired). Course-specific docs live inside each folder (for example `COE202/README.md` and `COE202/HANDOFF.md`).

Run the COE 202 test suite from the repo root with:

```bash
python COE202/tests/e2e/runner.py --portal-dir COE202 --tier all
```
