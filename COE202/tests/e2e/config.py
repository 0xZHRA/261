"""Configuration, contracts, and expected constants for the COE 202 E2E test suite."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Optional


SUITE_DIR = Path(__file__).resolve().parent
MOCK_FIXTURE_DIR = SUITE_DIR / "mock_fixture"
DEFAULT_PLAYGROUND_DIR = Path(r"C:\Users\acer\Desktop\Automation\Academic\playground\course-portal")


@dataclass(frozen=True)
class ChapterSpec:
    vid: str
    num: int
    title: str
    short_title: str
    widget_id: str
    keywords: tuple[str, ...]


EXPECTED_CHAPTERS: tuple[ChapterSpec, ...] = (
    ChapterSpec(
        vid="v1",
        num=1,
        title="Number Systems, Arithmetic & Codes",
        short_title="1. Number Systems",
        widget_id="base-converter",
        keywords=("number", "binary", "hex", "bcd", "parity", "base"),
    ),
    ChapterSpec(
        vid="v2",
        num=2,
        title="Binary Logic & Boolean Algebra",
        short_title="2. Boolean Algebra",
        widget_id="boolean-evaluator",
        keywords=("boolean", "gate", "truth table", "demorgan", "duality"),
    ),
    ChapterSpec(
        vid="v3",
        num=3,
        title="Canonical & Standard Forms",
        short_title="3. Canonical Forms",
        widget_id="canonical-builder",
        keywords=("minterm", "maxterm", "sop", "pos", "canonical"),
    ),
    ChapterSpec(
        vid="v4",
        num=4,
        title="Gate Timing, Universal Gates & XOR/Parity",
        short_title="4. Timing & Universal Gates",
        widget_id="gate-timing-sim",
        keywords=("propagation", "delay", "nand", "nor", "xor", "parity"),
    ),
    ChapterSpec(
        vid="v5",
        num=5,
        title="Karnaugh Maps & Don't-Care Simplification",
        short_title="5. Karnaugh Maps",
        widget_id="kmap-solver",
        keywords=("karnaugh", "k-map", "implicant", "don't-care", "don't care"),
    ),
    ChapterSpec(
        vid="v6",
        num=6,
        title="Verilog Part 1 — Structural & Dataflow",
        short_title="6. Verilog Part 1",
        widget_id="verilog1-tracer",
        keywords=("verilog", "module", "assign", "wire", "delay"),
    ),
    ChapterSpec(
        vid="v7",
        num=7,
        title="Combinational Circuit Design Procedure",
        short_title="7. Comb. Design",
        widget_id="comb-7seg-lab",
        keywords=("combinational", "design", "7-seg", "seven-segment", "converter"),
    ),
    ChapterSpec(
        vid="v8",
        num=8,
        title="Arithmetic Circuits, Signed Numbers & Delay",
        short_title="8. Arithmetic & Delay",
        widget_id="arithmetic-rca-sim",
        keywords=("adder", "ripple", "rca", "complement", "signed", "carry"),
    ),
    ChapterSpec(
        vid="v9",
        num=9,
        title="MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
        short_title="9. MSI Blocks",
        widget_id="msi-decoder-mux-sim",
        keywords=("decoder", "encoder", "mux", "multiplexer", "shannon", "demux"),
    ),
    ChapterSpec(
        vid="v10",
        num=10,
        title="Verilog Part 2 — Behavioral Combinational Modeling",
        short_title="10. Verilog Part 2",
        widget_id="verilog2-behavioral-sim",
        keywords=("always", "behavioral", "case", "blocking", "verilog"),
    ),
    ChapterSpec(
        vid="v11",
        num=11,
        title="Sequential Circuits — Latches, FFs, Timing & FSM Design",
        short_title="11. Sequential & FSM",
        widget_id="seq-fsm-timing-sim",
        keywords=("flip-flop", "latch", "mealy", "moore", "setup", "hold", "fsm"),
    ),
    ChapterSpec(
        vid="v12",
        num=12,
        title="Registers & Counters",
        short_title="12. Registers & Counters",
        widget_id="register-counter-sim",
        keywords=("register", "shift", "counter", "modulo", "ripple"),
    ),
    ChapterSpec(
        vid="v13",
        num=13,
        title="Verilog Part 3 — Sequential, FSM, Registers & Counters",
        short_title="13. Verilog Part 3",
        widget_id="verilog3-seq-tracer",
        keywords=("non-blocking", "nonblocking", "posedge", "sequential", "fsm", "reset"),
    ),
)

CHAPTER_BY_VID: dict[str, ChapterSpec] = {ch.vid: ch for ch in EXPECTED_CHAPTERS}
EXPECTED_VIDS: tuple[str, ...] = tuple(ch.vid for ch in EXPECTED_CHAPTERS)
EXPECTED_WIDGET_IDS: tuple[str, ...] = tuple(ch.widget_id for ch in EXPECTED_CHAPTERS)

EXPECTED_THEMES: tuple[str, ...] = (
    "light",
    "sepia",
    "dark",
    "tokyo-night",
    "gruvbox-dark",
)
DAYLIGHT_THEMES: tuple[str, ...] = ("light", "sepia")
NIGHT_THEMES: tuple[str, ...] = ("dark", "tokyo-night", "gruvbox-dark")

# Major 2 deducted items (>= 1.0 pt: 8 items; < 1.0 pt: Q1a, Q1b -> total 19.0 / 50 pts lost)
MAJOR2_GE1_PATTERNS: tuple[tuple[str, str], ...] = (
    ("Q2di", r"Q2\s*\(?\s*d\s*\)?\s*\(?\s*i\s*\)?(?!\s*i)"),
    ("Q2d-(ii)-(iii)", r"Q2\s*\(?\s*d\s*\)?[\s\-]*\(?\s*ii\s*\)?.*\(?\s*iii\s*\)?"),
    ("Q3a", r"Q3\s*\(?\s*a\s*\)?"),
    ("Q3b", r"Q3\s*\(?\s*b\s*\)?"),
    ("Q4a", r"Q4\s*\(?\s*a\s*\)?"),
    ("Q4b", r"Q4\s*\(?\s*b\s*\)?"),
    ("Q5a", r"Q5\s*\(?\s*a\s*\)?"),
    ("Q6", r"\bQ6\b"),
)

MAJOR2_LT1_PATTERNS: tuple[tuple[str, str], ...] = (
    ("Q1a", r"Q1\s*\(?\s*a\s*\)?"),
    ("Q1b", r"Q1\s*\(?\s*b\s*\)?"),
)

DESKTOP_VIEWPORT = {"width": 1280, "height": 900}
MOBILE_VIEWPORT = {"width": 390, "height": 844}


@dataclass
class RuntimeTarget:
    mode: str  # "portal-dir" | "url" | "mock"
    base_url: str
    portal_dir: Optional[Path] = None
    playground_dir: Optional[Path] = None
    run_playground_scripts: bool = False
    default_timeout_ms: int = 5000
    nav_timeout_ms: int = 15000
    verbose: bool = False
    is_mock: bool = False


_ACTIVE_TARGET: Optional[RuntimeTarget] = None


def set_runtime_target(target: RuntimeTarget) -> None:
    global _ACTIVE_TARGET
    _ACTIVE_TARGET = target


def get_runtime_target() -> RuntimeTarget:
    if _ACTIVE_TARGET is None:
        raise RuntimeError(
            "RuntimeTarget is not configured. Run via runner.py or call set_runtime_target()."
        )
    return _ACTIVE_TARGET
