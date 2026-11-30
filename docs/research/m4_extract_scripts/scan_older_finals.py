import pathlib, fitz, re

files = [
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE202_Final_Solution_T162.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE202_Final_Solution_T161.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE 202_Final_151-Key.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE 202_Final_142_key.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE 202_Final_141_Key.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\221 Finall.pdf",
    r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\213 Final.pdf",
]

out = []
for fp in files:
    p = pathlib.Path(fp)
    doc = fitz.open(str(p))
    txt = "\n".join(f"--- P{i+1} ---\n" + pg.get_text("text") for i, pg in enumerate(doc))
    hits = []
    for kw in [r"\bJK\b", r"\bT-?FF\b", r"T flip", r"implication", r"state reduction", r"excitation", r"hold", r"setup", r"self-?correct"]:
        for m in re.finditer(kw, txt, re.I):
            s = max(0, m.start() - 120)
            e = min(len(txt), m.end() + 200)
            hits.append((kw, txt[s:e].replace("\n", " ")))
    out.append(f"=== {p.name} ({len(doc)}p) | {len(hits)} hits ===")
    for kw, snip in hits[:12]:
        out.append(f"  [{kw}] {snip}")

out_path = pathlib.Path(r"C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\explorer_m4_1\_pdf_text\older_finals_scan.txt")
out_path.write_text("\n".join(out), encoding="utf-8")
print("Wrote", out_path)
