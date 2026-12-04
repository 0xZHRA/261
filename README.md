# Term 261 — Study Portals

All my KFUPM Term 261 course study portals in one repository, published with GitHub Pages.

| Course | Folder | Live |
|---|---|---|
| COE 202 — Digital Logic Design | [`COE202/`](COE202/) | https://0xzhra.github.io/261/COE202/ |
| MATH 201 — Calculus III | [`MATH201/`](MATH201/) | https://0xzhra.github.io/261/MATH201/ |
| EE 201 — Electric Circuits | [`EE201/`](EE201/) | https://0xzhra.github.io/261/EE201/ |

The home page (`index.html`) links to each course. Every course is self-contained in its own folder and only loads its own files, so adding courses does not slow any of them down.

Each folder keeps the full commit history of the course's original repository (the separate COE202, Math201 and EE201 repos have been merged in here and retired). Course-specific docs live inside each folder (for example `COE202/README.md` and `COE202/HANDOFF.md`).

Run the COE 202 test suite from the repo root with:

```bash
python COE202/tests/e2e/runner.py --portal-dir COE202 --tier all
```
