import pathlib

try:
    import fitz
    BACKEND = "fitz"
except ImportError:
    import pypdf
    BACKEND = "pypdf"

out_dir = pathlib.Path(r"C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\explorer_m4_1\_pdf_text")
out_dir.mkdir(parents=True, exist_ok=True)

pdfs = [
    ("slides_11_seq", r"C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\Drag_Into_NotebookLM_Sources\11 - Sequential Circuits Analysis and Design.pdf"),
    ("note_Seq_Crt", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\06_Lecture_Notes_&_Topic_Summaries\Seq_Crt.pdf"),
    ("note_Flip_Flops", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\06_Lecture_Notes_&_Topic_Summaries\Flip_Flops.pdf"),
    ("note_Seq_Analysis", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\06_Lecture_Notes_&_Topic_Summaries\Seq_Analysis.pdf"),
    ("note_Mealy_Moore", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\06_Lecture_Notes_&_Topic_Summaries\Mealy_Moore.pdf"),
    ("note_Seq_Design", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\06_Lecture_Notes_&_Topic_Summaries\Seq_Design.pdf"),
    ("syllabus_261", r"C:\Users\acer\.gemini\antigravity\brain\49a8368b-9eda-4305-9b94-530dbb6ab8b8\scratch\syllabi_downloads\261-COE202_Guide.pdf"),
    ("final_242", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\242_COE202-Final-key_2.pdf"),
    ("final_241", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE202_T241_Final_Exam_Key.pdf"),
    ("final_232", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\T232 COE 202 Final Key.pdf"),
    ("final_231", r"C:\Users\acer\Desktop\Studying\COE\COE202_Resources\03_Final_Exams\Recent_Terms_Recommended\COE202_T231_Final_C.pdf"),
]

print(f"Using backend: {BACKEND}")
for name, p in pdfs:
    src = pathlib.Path(p)
    if not src.exists():
        print(f"[MISSING] {name}: {p}")
        continue
    lines = []
    if BACKEND == "fitz":
        doc = fitz.open(str(src))
        for i, page in enumerate(doc, 1):
            lines.append(f"=== PAGE {i} ===")
            lines.append(page.get_text("text"))
        n_pages = len(doc)
    else:
        reader = pypdf.PdfReader(str(src))
        n_pages = len(reader.pages)
        for i, page in enumerate(reader.pages, 1):
            lines.append(f"=== PAGE {i} ===")
            lines.append(page.extract_text() or "")
    out_file = out_dir / f"{name}.txt"
    out_file.write_text("\n".join(lines), encoding="utf-8")
    print(f"[OK] {name}: {n_pages} pages -> {out_file.name} ({out_file.stat().st_size} bytes)")
