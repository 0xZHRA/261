#!/usr/bin/env python3
"""
major2_figures.py - build the annotated paper images used by the Major 2 Review page.

Two modes:

1. Reconstruction mode (default, used for the published build):
       python tools/major2_figures.py
   Draws each deducted answer region as a faithful re-drawing of what was written on
   the paper (transcribed from the Gradescope record in docs/survey/major2_inventory.md)
   and marks the exact error with red boxes/circles (#ef4444, width >= 4).
   Every image carries a visible "Reconstruction" banner so it is never mistaken for
   the original scan.

2. Scan mode (run on the computer that holds the Gradescope audit PNGs):
       python tools/major2_figures.py --scans "C:/.../scratch/gradescope_audit" --preview
   Crops page_08.png .. page_18.png with the exact Gradescope crop rectangles and draws
   the red marks from tools/major2_marks.json (fractions of the crop). Open the preview
   folder, nudge any mark in the JSON so it sits on the error, re-run without --preview
   to overwrite figures/major2/*.png, then rebuild the portal. The cover page
   (page_07.png, student ID) is never read.
"""
from __future__ import annotations

import argparse
import json
import pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "figures" / "major2"
RED = (239, 68, 68)
INK = (38, 52, 86)
PAPER = (251, 250, 245)
RULE = (222, 228, 238)

FONT_DIRS = [
    "/usr/share/fonts/truetype/liberation", "/usr/share/fonts/truetype/dejavu",
    "C:/Windows/Fonts", "/Library/Fonts", "/System/Library/Fonts/Supplemental",
]


def font(names, size):
    for d in FONT_DIRS:
        for n in names:
            p = pathlib.Path(d) / n
            if p.exists():
                return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()


HAND = lambda s: font(["LiberationSerif-Italic.ttf", "DejaVuSerif-Italic.ttf", "georgiai.ttf", "ariali.ttf"], s)
MONO = lambda s: font(["LiberationMono-Regular.ttf", "DejaVuSansMono.ttf", "consola.ttf", "cour.ttf"], s)
SANS = lambda s: font(["DejaVuSans.ttf", "LiberationSans-Regular.ttf", "arial.ttf"], s)
SANSB = lambda s: font(["DejaVuSans-Bold.ttf", "LiberationSans-Bold.ttf", "arialbd.ttf"], s)

# --------------------------------------------------------------------------------------
# Figure specs (canvas 1400 px wide). Element kinds:
#   ("t", x, y, text, size)            handwriting-style text
#   ("m", x, y, text, size)            monospace text (code / tables)
#   ("b", x1, y1, x2, y2, label)        pencil block (decoder, MUX, adder ...)
#   ("l", [x1, y1, x2, y2, ...])        pencil wire
#   ("R", x1, y1, x2, y2, note, nx, ny) red rectangle + callout note at (nx, ny)
#   ("O", x1, y1, x2, y2, note, nx, ny) red ellipse   + callout note at (nx, ny)
#   ("S", i, "substring", "R"|"O", note, nx, ny)  red mark around a substring of text item i
# --------------------------------------------------------------------------------------
SPECS = {
    "major2_q1a.png": dict(h=430, title="Q1(a)  ABS1Bit module (Exam page 2)  -0.50", items=[
        ("t", 60, 90, "module ABS1Bit (Xi, S, Fin, Yi, Fout);", 34),
        ("t", 90, 150, "assign Fout = Xi | Fin)", 34),
        ("t", 90, 210, "and (W1, S, Fin)", 34),
        ("t", 90, 270, "xor (Yi, W1, Xi)", 34),
        ("t", 60, 330, "endmodule", 34),
        ("S", 1, "assign Fout = Xi | Fin)", "R", "missing #2 delay (-0.5); stray ')' and no ';'", 560, 152),
        ("S", 2, "W1", "O", "W1 used but never declared: wire w1;", 560, 218),
    ]),
    "major2_q1b.png": dict(h=400, title="Q1(b)  Two ABS1Bit instances (Exam page 3)  -0.75", items=[
        ("t", 60, 90, "module ABS2Bit (X1, X0, Fin, Y1, Y0, Fout);", 32),
        ("t", 90, 160, "ABS1Bit M0 (X0, X1, Fin, Y0, Y0, F1)", 32),
        ("t", 90, 230, "ABS1Bit M1 (X1, X1, F1, Y0, Y1, Fout)", 32),
        ("t", 60, 300, "endmodule", 32),
        ("S", 1, "Y0, Y0,", "R", "6 connections for a 5-port module", 760, 95),
        ("S", 2, "Y0,", "R", "extra Y0 shifts Y1 and Fout", 760, 300),
        ("S", 1, "F1", "O", "F1 is never declared: wire F1;", 760, 195),
    ]),
    "major2_q2di.png": dict(h=330, title="Q2(d)(i)  Bits needed for Z (Exam page 5)  -1.00", items=[
        ("t", 60, 100, "When substituting in the table below, we have F(min, max) = (-10, 4)", 30),
        ("t", 60, 160, "meaning we need 5 bits because F(min) = -2^(n-1) for 2's comp", 30),
        ("S", 0, "(-10, 4)", "O", "Z(+2) = -2, not -10", 1020, 40),
        ("S", 1, "5 bits", "R", "true range -2..+4 needs 4 bits", 380, 240),
    ]),
    "major2_q2d_ii_iii.png": dict(h=700, title="Q2(d)(ii)-(iii)  Truth table and SOP (Exam page 5)  -1.50", items=[
        ("m", 100, 80, "x2 x1 x0 |  X  |   Z  | Sign", 28),
        ("l", [95, 118, 720, 118]),
        ("m", 100, 130, " 0  0  0 |  0  |   4  |  0", 28),
        ("m", 100, 175, " 0  0  1 |  1  |   0  |  0", 28),
        ("m", 100, 220, " 0  1  0 |  2  | -10  |  1", 28),
        ("m", 100, 265, " 0  1  1 |  3  |  -2  |  1", 28),
        ("m", 100, 310, " 1  0  0 | -4  |   0  |  0", 28),
        ("m", 100, 355, " 1  0  1 | -3  |  -2  |  1", 28),
        ("m", 100, 400, " 1  1  0 | -2  |  -2  |  1", 28),
        ("m", 100, 445, " 1  1  1 | -1  |   0  |  0", 28),
        ("t", 100, 540, "Z(x2,x1,x0) = Sum m(2,3,5,6) = x2'x1x0' + x2'x1x0 + x2x1'x0 + x2x1x0'", 28),
        ("R", 88, 214, 730, 258, "Z(+2) = -2 (sign still 1)", 760, 220),
        ("R", 88, 260, 730, 394, "X outside -2..+2: these rows are don't-cares", 760, 310),
        ("R", 88, 528, 1340, 580, "canonical, not minimum (-0.5)", 760, 610),
    ]),
    "major2_q3a.png": dict(h=520, title="Q3(a)  Delay of 3-bit and 8-bit adders (Exam page 6)  -4.50", items=[
        ("b", 80, 60, 1320, 215, ""),
        ("t", 110, 120, "NOT=1  MUX=5  AND=2  XOR=5  AND=2  OR=2  XOR=5  OR=2", 30),
        ("t", 110, 170, "(delays written on bit-slice 0)", 24),
        ("t", 80, 270, "3 bit circuit = 22 ns * 3 = 66 ns", 34),
        ("t", 80, 340, "8 bit -> 22 ns * 8 = 176 ns", 34),
        ("t", 900, 300, "MSB = 2D1 + (N-1)D", 28),
        ("S", 3, "22 ns * 3 = 66 ns", "R", "whole slice delay times n: pre-logic runs in parallel", 640, 225),
        ("S", 4, "22 ns * 8 = 176 ns", "R", "correct: 17 + 4 + 5 = 26 ns and 17 + 6x4 + 5 = 46 ns", 300, 440),
    ]),
    "major2_q3b.png": dict(h=760, title="Q3(b)  Y = A - 4B - 1 with minimum hardware (Exam page 7)  -1.25", items=[
        ("t", 60, 80, "Y = A - 4B - 1  =>  A + 4(B' + 1) - 1 = A + 4(B') + 3", 30),
        ("t", 60, 140, "Max range of y: 18 -> 6 bits needed", 30),
        ("t", 60, 195, "min range of y: -1 -> 1 bit needed", 30),
        ("t", 60, 255, "4B = [x0, 0, 0]", 30),
        ("t", 60, 310, "B ext: [x2, x2, x0, x0, 0, 0]", 30),
        ("b", 140, 400, 520, 520, "6-bit RCA   A + 4B'"),
        ("b", 700, 400, 1080, 520, "6-bit RCA   + 000011"),
        ("l", [520, 460, 700, 460]), ("l", [330, 360, 330, 400]), ("l", [1080, 460, 1180, 460]),
        ("t", 1190, 470, "Y", 30),
        ("S", 2, "-1 -> 1 bit needed", "R", "min is A=-4, B=+3: Y = -17", 680, 190),
        ("S", 3, "[x0, 0, 0]", "R", "x1 (B1) dropped", 680, 250),
        ("S", 4, "[x2, x2, x0, x0, 0, 0]", "R", "B1 missing and no inverters on B", 680, 310),
        ("R", 686, 388, 1094, 532, "second adder not needed: Y = A + (4B)'", 640, 600),
    ]),
    "major2_q4a.png": dict(h=760, title="Q4(a)  3-to-8 decoder from 2-to-4 decoders (Exam page 8)  -4.00", items=[
        ("b", 80, 280, 300, 470, "2x4 DEC"), ("t", 90, 300, "a2", 24), ("t", 90, 350, "a1", 24), ("t", 90, 440, "EN = 1", 24),
        ("b", 560, 40, 780, 200, "2x4"), ("b", 560, 240, 780, 400, "2x4"), ("b", 560, 440, 780, 600, "2x4"),
        ("b", 80, 560, 300, 720, "2x4"), ("t", 90, 590, "a1", 24), ("t", 90, 640, "a1", 24),
        ("l", [300, 320, 430, 320, 430, 170, 560, 170]), ("l", [300, 370, 560, 370]), ("l", [300, 420, 430, 420, 430, 570, 560, 570]),
        ("t", 800, 80, "Y8 Y7 Y6 Y5", 26), ("t", 800, 280, "Y3 Y2 Y1 Y0", 26), ("t", 800, 480, "Y8 Y7 Y6 Y5", 26),
        ("R", 84, 424, 220, 466, "external EN missing", 330, 480),
        ("O", 70, 572, 150, 680, "(a1, a1) inputs", 330, 650),
        ("R", 792, 466, 1000, 514, "labels repeat, Y4 missing", 1020, 470),
        ("R", 40, 20, 1350, 740, "5 decoders drawn: minimum is 3", 1020, 680),
    ]),
    "major2_q4b.png": dict(h=760, title="Q4(b)  f and g from one 3-to-8 decoder (Exam page 9)  -2.00 (regrade in review)", items=[
        ("t", 60, 80, "g(w,x,y) = PI M(0,1,2,3,4,5)  ->  SUM m(6,7)", 30),
        ("b", 300, 150, 540, 700, "3x8"),
        ("t", 220, 200, "w", 30), ("t", 220, 260, "x", 30), ("t", 220, 320, "y", 30), ("t", 240, 650, "EN = 1", 24),
        ("l", [250, 215, 300, 215]), ("l", [250, 275, 300, 275]), ("l", [250, 335, 300, 335]),
        ("m", 500, 190, "0", 28),
        ("m", 500, 250, "1", 28),
        ("m", 500, 310, "2", 28),
        ("m", 500, 370, "3", 28),
        ("m", 500, 430, "4", 28),
        ("m", 500, 490, "5", 28),
        ("m", 500, 550, "6", 28),
        ("m", 500, 610, "7", 28),
        ("b", 820, 210, 980, 440, "OR"), ("b", 820, 560, 980, 680, "OR"),
        ("l", [540, 328, 820, 260]),
        ("l", [540, 448, 820, 305]),
        ("l", [540, 508, 820, 350]),
        ("l", [540, 568, 820, 395]),
        ("l", [540, 628, 820, 430]),
        ("l", [540, 568, 820, 590]),
        ("l", [540, 628, 820, 650]),
        ("t", 1000, 330, "f", 32), ("t", 1000, 610, "g", 32),
        ("R", 806, 196, 996, 456, "5-input OR: minimum is 3-input NOR on 0,1,3 (-0.5)", 600, 720),
        ("O", 200, 170, 290, 360, "MSB-to-LSB order not labelled on the decoder pins (-1.5, regrade in review)", 560, 140),
    ]),
    "major2_q5a.png": dict(h=640, title="Q5(a)  F(A,B,C) on a 4-to-1 MUX (Exam page 10)  -1.50", items=[
        ("m", 760, 60, "  AB:  00  01  11  10", 26),
        ("m", 760, 120, "C'   [ 0][ 1][ 3][ 2]", 26),
        ("m", 760, 180, "C    [ 4][ 5][ 7][ 6]", 26),
        ("m", 760, 250, "read: C'  C   0   C", 26),
        ("b", 200, 120, 420, 460, "MUX"),
        ("t", 90, 160, "C'", 30), ("t", 90, 240, "C", 30), ("t", 90, 320, "0", 30), ("t", 90, 400, "C", 30),
        ("l", [130, 175, 200, 175]), ("l", [130, 255, 200, 255]), ("l", [130, 335, 200, 335]), ("l", [130, 415, 200, 415]),
        ("l", [260, 460, 260, 540]), ("l", [360, 460, 360, 540]), ("t", 240, 580, "A", 30), ("t", 345, 580, "B", 30),
        ("l", [420, 290, 520, 290]), ("t", 530, 300, "F", 30),
        ("R", 746, 106, 1120, 222, "cells numbered in CAB order, not ABC", 760, 310),
        ("R", 70, 130, 150, 440, "3 of 4 inputs wrong: need C', 0, C, 1", 460, 420),
    ]),
    "major2_q6.png": dict(h=820, title="Q6  Universal signed/unsigned max-min (Exam page 12)  -2.00", items=[
        ("b", 140, 60, 420, 170, "FA  8 bits   -A"), ("b", 760, 60, 1040, 170, "FA  8 bits   -B"),
        ("b", 140, 260, 420, 400, "MUX   0:A   1:-A"), ("b", 760, 260, 1040, 400, "MUX   0:-B   1:B"),
        ("t", 470, 320, "type", 28),
        ("l", [280, 170, 280, 260]), ("l", [900, 170, 900, 260]),
        ("b", 420, 480, 760, 600, "Comp  X>Y  X=Y  X<Y"),
        ("l", [280, 400, 280, 540, 420, 540]), ("l", [900, 400, 900, 540, 760, 540]),
        ("b", 140, 670, 420, 780, "MUX  max"), ("b", 760, 670, 1040, 780, "MUX  min"),
        ("l", [590, 600, 590, 640, 280, 640, 280, 670]), ("l", [590, 640, 900, 640, 900, 670]),
        ("R", 126, 46, 1054, 184, "negating does not let an unsigned comparator handle signed numbers", 300, 216),
        ("R", 746, 246, 1054, 414, "inputs swapped: type=0 now picks -B", 840, 432),
        ("O", 120, 650, 440, 800, "max/min take the negated values, not A and B", 470, 800),
    ]),
}


def draw_reconstruction(name, spec):
    W, H = 1400, spec["h"] + 70
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    for y in range(110, H, 56):
        d.line([(0, y), (W, y)], fill=RULE, width=1)
    d.rectangle([0, 0, W, 44], fill=(236, 240, 246))
    d.text((16, 10), spec["title"], font=SANSB(22), fill=(30, 41, 59))
    d.text((W - 16, 14), "Reconstruction from the Gradescope record - not the original scan",
           font=SANS(16), fill=(100, 116, 139), anchor="ra")
    off = 50
    notes = []
    items = list(spec["items"])
    for j, it in enumerate(items):  # resolve substring marks into boxes using real font metrics
        if it[0] == "S":
            src = items[it[1]]
            f = HAND(src[4]) if src[0] == "t" else MONO(src[4])
            k0 = src[3].index(it[2])
            x0 = src[1] + d.textlength(src[3][:k0], font=f)
            x1 = x0 + d.textlength(it[2], font=f)
            bb = d.textbbox((src[1], src[2]), src[3], font=f)
            items[j] = (it[3], x0 - 10, bb[1] - 10, x1 + 10, bb[3] + 10, it[4], it[5], it[6])
    for it in items:
        k = it[0]
        if k in ("t", "m"):
            f = HAND(it[4]) if k == "t" else MONO(it[4])
            d.multiline_text((it[1], it[2] + off), it[3], font=f, fill=INK, spacing=14 if k == "m" else 6)
        elif k == "b":
            x1, y1, x2, y2, lab = it[1:6]
            d.rounded_rectangle([x1, y1 + off, x2, y2 + off], radius=12, outline=INK, width=3)
            if lab:
                d.text(((x1 + x2) / 2, (y1 + y2) / 2 + off), lab, font=HAND(28), fill=INK, anchor="mm")
        elif k == "l":
            pts = it[1]
            d.line([(pts[i], pts[i + 1] + off) for i in range(0, len(pts), 2)], fill=INK, width=3)
        elif k in ("R", "O"):
            x1, y1, x2, y2, note, nx, ny = it[1:8]
            box = [x1, y1 + off, x2, y2 + off]
            (d.rounded_rectangle if k == "R" else d.ellipse)(box, outline=RED, width=5, **({"radius": 10} if k == "R" else {}))
            notes.append((note, nx, ny + off, box))
    for note, nx, ny, box in notes:  # callouts on top of everything
        f = SANSB(22)
        tb = d.textbbox((nx, ny), note, font=f)
        pad = 7
        d.rounded_rectangle([tb[0] - pad, tb[1] - pad, tb[2] + pad, tb[3] + pad], radius=8, fill=(255, 255, 255), outline=RED, width=3)
        d.text((nx, ny), note, font=f, fill=RED)
        cx = min(max(nx, box[0]), box[2]); cy = box[1] if ny < box[1] else (box[3] if ny > box[3] else ny)
        lx = tb[0] - pad if nx > box[2] else (tb[2] + pad if tb[2] < box[0] else (tb[0] + tb[2]) / 2)
        ly = (tb[1] + tb[3]) / 2 if (nx > box[2] or tb[2] < box[0]) else (tb[1] - pad if ny > box[3] else tb[3] + pad)
        if not (box[0] <= lx <= box[2] and box[1] <= ly <= box[3]):
            d.line([(lx, ly), (cx, cy)], fill=RED, width=3)
    return im


def from_scans(scan_dir: pathlib.Path, preview: bool):
    marks = json.loads((ROOT / "tools" / "major2_marks.json").read_text(encoding="utf-8"))
    dest = (OUT / "_preview") if preview else OUT
    dest.mkdir(parents=True, exist_ok=True)
    for name, m in marks.items():
        page = scan_dir / m["page"]
        if m["page"] == "page_07.png":
            raise SystemExit("Refusing to read the cover page (personal data).")
        im = Image.open(page).convert("RGB")
        W, H = im.size
        x1, x2, y1, y2 = m["crop"]
        crop = im.crop((int(W * x1 / 100), int(H * y1 / 100), int(W * x2 / 100), int(H * y2 / 100)))
        d = ImageDraw.Draw(crop)
        cw, ch = crop.size
        for mk in m["marks"]:
            bx = [cw * mk["box"][0], ch * mk["box"][1], cw * mk["box"][2], ch * mk["box"][3]]
            (d.ellipse if mk.get("shape") == "ellipse" else d.rectangle)(bx, outline=RED, width=max(4, cw // 250))
            f = SANSB(max(16, cw // 55))
            tx, ty = bx[0], max(0, bx[1] - f.size - 12)
            tb = d.textbbox((tx, ty), mk["note"], font=f)
            d.rectangle([tb[0] - 5, tb[1] - 4, tb[2] + 5, tb[3] + 4], fill=(255, 255, 255), outline=RED, width=2)
            d.text((tx, ty), mk["note"], font=f, fill=RED)
        crop.save(dest / name, optimize=True)
        print("wrote", dest / name)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--scans", type=pathlib.Path, help="folder holding page_08.png .. page_18.png")
    ap.add_argument("--preview", action="store_true", help="write to figures/major2/_preview instead")
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    if a.scans:
        from_scans(a.scans, a.preview)
        return
    for name, spec in SPECS.items():
        draw_reconstruction(name, spec).save(OUT / name, optimize=True)
        print("wrote", OUT / name)


if __name__ == "__main__":
    main()
