# Term 261 — Study Portals

All my KFUPM Term 261 course study portals in one repository, published with GitHub Pages.

**One page for everything: https://0xzhra.github.io/261/** — the course switcher at the top (COE 202 · MATH 201 · EE 201) opens each course inside the same page. The address stays `/261/` (a `#coe202`, `#math201` or `#ee201` tag remembers which course is open), and the page reopens the last course you used. A course only loads the first time you open it, so the page stays fast.

| Course | Folder |
|---|---|
| COE 202 — Digital Logic Design | [`COE202/`](COE202/) |
| MATH 201 — Calculus III | [`MATH201/`](MATH201/) |
| EE 201 — Electric Circuits | [`EE201/`](EE201/) |

Each folder keeps the full commit history of the course's original repository (the separate COE202, Math201 and EE201 repos have been merged in here and retired). Course-specific docs live inside each folder (for example `COE202/README.md` and `COE202/HANDOFF.md`).

Run the COE 202 test suite from the repo root with:

```bash
python COE202/tests/e2e/runner.py --portal-dir COE202 --tier all
```
