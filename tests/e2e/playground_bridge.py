"""Subprocess bridge for running playground verification scripts and Node syntax checks."""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any


def _run_cmd(cmd: list[str], cwd: Path, timeout_s: int) -> dict[str, Any]:
    try:
        proc = subprocess.run(
            cmd,
            cwd=str(cwd),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout_s,
        )
        return {
            "command": " ".join(cmd),
            "returncode": proc.returncode,
            "passed": proc.returncode == 0,
            "stdout": proc.stdout[-4000:],
            "stderr": proc.stderr[-4000:],
            "timed_out": False,
        }
    except subprocess.TimeoutExpired as exc:
        return {
            "command": " ".join(cmd),
            "returncode": -1,
            "passed": False,
            "stdout": (exc.stdout or "")[-2000:] if isinstance(exc.stdout, str) else "",
            "stderr": f"TIMEOUT after {timeout_s}s",
            "timed_out": True,
        }


def run_playground_checks(
    portal_dir: Path,
    playground_dir: Path,
    scratch_tmp_root: Path,
) -> list[dict[str, Any]]:
    """Run node --check and playground verification scripts against a local portal_dir."""
    portal_dir = Path(portal_dir).resolve()
    playground_dir = Path(playground_dir).resolve()
    index_html = portal_dir / "index.html"
    results: list[dict[str, Any]] = []

    # 1. Node syntax checks on external JS files
    for rel_js in ("js/interactive_widgets.js", "course_bank.js"):
        js_file = portal_dir / rel_js
        if js_file.is_file():
            res = _run_cmd(["node", "--check", str(js_file)], cwd=portal_dir, timeout_s=15)
            res["name"] = f"node_check:{rel_js}"
            results.append(res)

    # 2. playground/scripts/verify_portal.py
    verify_portal = playground_dir / "scripts" / "verify_portal.py"
    if verify_portal.is_file():
        res = _run_cmd(
            [sys.executable, str(verify_portal), "--portal", str(index_html)],
            cwd=playground_dir,
            timeout_s=35,
        )
        res["name"] = "playground:verify_portal.py"
        results.append(res)

    # 3. playground/scripts/test_video_progress.js
    test_video = playground_dir / "scripts" / "test_video_progress.js"
    if test_video.is_file():
        res = _run_cmd(
            ["node", str(test_video), "--html", str(index_html)],
            cwd=playground_dir,
            timeout_s=25,
        )
        res["name"] = "playground:test_video_progress.js"
        results.append(res)

    # 4. playground/scripts/cdp_screenshot_audit.js (cleanup shots dir afterward)
    cdp_audit = playground_dir / "scripts" / "cdp_screenshot_audit.js"
    if cdp_audit.is_file():
        shots_dir = Path(scratch_tmp_root) / "_qa_shots_bridge"
        if shots_dir.exists():
            shutil.rmtree(shots_dir, ignore_errors=True)
        shots_dir.mkdir(parents=True, exist_ok=True)
        try:
            res = _run_cmd(
                ["node", str(cdp_audit), "--html", str(index_html), "--out", str(shots_dir)],
                cwd=playground_dir,
                timeout_s=45,
            )
            res["name"] = "playground:cdp_screenshot_audit.js"
            results.append(res)
        finally:
            shutil.rmtree(shots_dir, ignore_errors=True)

    return results
