"""CLI runner for the independent 4-Tier COE 202 E2E test suite."""

from __future__ import annotations

import argparse
import json
import sys
import time
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

# Ensure suite root is importable regardless of cwd
_SUITE_ROOT = Path(__file__).resolve().parent
if str(_SUITE_ROOT) not in sys.path:
    sys.path.insert(0, str(_SUITE_ROOT))

from browser import SharedBrowserManager, set_shared_browser
from config import (
    DEFAULT_PLAYGROUND_DIR,
    MOCK_FIXTURE_DIR,
    RuntimeTarget,
    set_runtime_target,
)
from playground_bridge import run_playground_checks
from server import PortalHTTPServer
from tiers.tier1_features import (
    TestTier1ExamBank,
    TestTier1Explanations,
    TestTier1Major2Review,
    TestTier1ScrollProgressBar,
    TestTier1Shell,
    TestTier1Syllabus,
    TestTier1WidgetsAndSVGs,
)
from tiers.tier2_boundaries import TestTier2Boundaries
from tiers.tier3_cross_feature import TestTier3CrossFeature
from tiers.tier4_workflows import TestTier4StudentWorkflows


TIER_CLASSES: dict[str, list[type[unittest.TestCase]]] = {
    "1": [
        TestTier1Shell,
        TestTier1Syllabus,
        TestTier1Explanations,
        TestTier1WidgetsAndSVGs,
        TestTier1ScrollProgressBar,
        TestTier1ExamBank,
        TestTier1Major2Review,
    ],
    "2": [TestTier2Boundaries],
    "3": [TestTier3CrossFeature],
    "4": [TestTier4StudentWorkflows],
}


def _check_live_url_reachable(url: str, timeout_s: int = 12) -> tuple[int, str]:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "COE202-E2E-Runner/1.0"},
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=timeout_s) as resp:
        return int(resp.status), str(resp.geturl() or url)


class _RecordingResult(unittest.TextTestResult):
    def __init__(self, stream, descriptions, verbosity):
        super().__init__(stream, descriptions, verbosity)
        self.passed_tests: list[str] = []
        self.subtest_failures: list[dict[str, str]] = []

    def addSuccess(self, test: unittest.TestCase) -> None:
        super().addSuccess(test)
        self.passed_tests.append(test.id())

    def addSubTest(self, test: unittest.TestCase, subtest: unittest.TestCase, err) -> None:
        super().addSubTest(test, subtest, err)
        if err is not None:
            self.subtest_failures.append(
                {
                    "test": subtest.id(),
                    "error": self._exc_info_to_string(err, subtest),
                }
            )


class _RecordingRunner(unittest.TextTestRunner):
    resultclass = _RecordingResult


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="COE 202 Opaque-Box 4-Tier E2E Test Suite Runner"
    )
    target_grp = parser.add_mutually_exclusive_group(required=True)
    target_grp.add_argument(
        "--portal-dir",
        type=Path,
        help="Path to local built portal directory containing index.html",
    )
    target_grp.add_argument(
        "--url",
        "--base-url",
        dest="url",
        type=str,
        help="Live HTTP/HTTPS URL of the deployed portal (e.g. https://0xzhra.github.io/261/COE202/)",
    )
    target_grp.add_argument(
        "--mock",
        action="store_true",
        help="Run the full 4-tier suite against the bundled mock_fixture/",
    )

    parser.add_argument(
        "--tier",
        choices=["all", "1", "2", "3", "4"],
        default="all",
        help="Which test tier to execute (default: all)",
    )
    parser.add_argument(
        "--run-playground-scripts",
        action="store_true",
        help="Also run playground/scripts/ checks & node --check (local --portal-dir / --mock only)",
    )
    parser.add_argument(
        "--playground-dir",
        type=Path,
        default=DEFAULT_PLAYGROUND_DIR,
        help=f"Path to playground directory (default: {DEFAULT_PLAYGROUND_DIR})",
    )
    parser.add_argument(
        "--json-out",
        type=Path,
        default=None,
        help="Optional path to write JSON execution summary",
    )
    parser.add_argument(
        "--verbose",
        "-v",
        action="store_true",
        help="Verbose test output",
    )
    return parser.parse_args(argv)


def _build_suite(tier: str) -> unittest.TestSuite:
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()
    tiers_to_run = ["1", "2", "3", "4"] if tier == "all" else [tier]
    for t in tiers_to_run:
        for cls in TIER_CLASSES[t]:
            suite.addTests(loader.loadTestsFromTestCase(cls))
    return suite


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    t_start = time.perf_counter()

    playground_results: list[dict[str, Any]] = []
    server: PortalHTTPServer | None = None
    browser_mgr: SharedBrowserManager | None = None

    try:
        if args.mock:
            portal_dir = MOCK_FIXTURE_DIR
            server = PortalHTTPServer(portal_dir, verbose=args.verbose)
            base_url = server.start()
            target = RuntimeTarget(
                mode="mock",
                base_url=base_url,
                portal_dir=portal_dir,
                playground_dir=args.playground_dir,
                run_playground_scripts=args.run_playground_scripts,
                verbose=args.verbose,
                is_mock=True,
            )
        elif args.portal_dir is not None:
            portal_dir = args.portal_dir.resolve()
            server = PortalHTTPServer(portal_dir, verbose=args.verbose)
            base_url = server.start()
            target = RuntimeTarget(
                mode="portal-dir",
                base_url=base_url,
                portal_dir=portal_dir,
                playground_dir=args.playground_dir,
                run_playground_scripts=args.run_playground_scripts,
                verbose=args.verbose,
                is_mock=False,
            )
        else:
            live_url = str(args.url).strip()
            status, resolved_url = _check_live_url_reachable(live_url)
            if status != 200:
                print(f"[FAIL] Live URL returned HTTP {status}: {live_url}", file=sys.stderr)
                return 1
            target = RuntimeTarget(
                mode="url",
                base_url=resolved_url,
                portal_dir=None,
                playground_dir=None,
                run_playground_scripts=False,
                verbose=args.verbose,
                is_mock=False,
            )

        set_runtime_target(target)

        if args.run_playground_scripts:
            if target.portal_dir is None:
                print("[WARN] --run-playground-scripts ignored in --url mode.")
            else:
                playground_results = run_playground_checks(
                    portal_dir=target.portal_dir,
                    playground_dir=args.playground_dir,
                    scratch_tmp_root=_SUITE_ROOT.parent,
                )

        browser_mgr = SharedBrowserManager(verbose=args.verbose).start()
        set_shared_browser(browser_mgr)

        suite = _build_suite(args.tier)
        verbosity = 2 if args.verbose else 1
        runner = _RecordingRunner(verbosity=verbosity)
        result: _RecordingResult = runner.run(suite)  # type: ignore[assignment]

        pg_all_passed = all(r.get("passed", False) for r in playground_results)
        suite_passed = result.wasSuccessful() and pg_all_passed

        summary: dict[str, Any] = {
            "mode": target.mode,
            "base_url": target.base_url,
            "browser": browser_mgr.browser_label,
            "tier": args.tier,
            "duration_s": round(time.perf_counter() - t_start, 2),
            "tests_run": result.testsRun,
            "passed": len(result.passed_tests),
            "failures": len(result.failures),
            "errors": len(result.errors),
            "skipped": len(result.skipped),
            "playground_checks": playground_results,
            "overall_passed": suite_passed,
            "failure_details": [
                {"test": t.id(), "trace": tb} for t, tb in result.failures
            ],
            "error_details": [
                {"test": t.id(), "trace": tb} for t, tb in result.errors
            ],
            "subtest_failures": result.subtest_failures,
        }

        if args.json_out is not None:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json.dumps(summary, indent=2), encoding="utf-8")

        if playground_results:
            print("\n=== Playground & Syntax Checks ===")
            for pr in playground_results:
                tag = "PASS" if pr["passed"] else "FAIL"
                print(f"[{tag}] {pr['name']} (rc={pr['returncode']})")
                if not pr["passed"]:
                    print(pr["stdout"])
                    print(pr["stderr"])

        print(
            f"\nE2E Summary ({target.mode}): tests={result.testsRun}, "
            f"failures={len(result.failures)}, errors={len(result.errors)}, "
            f"playground_ok={pg_all_passed}, duration={summary['duration_s']}s"
        )
        return 0 if suite_passed else 1
    finally:
        set_shared_browser(None)
        if browser_mgr is not None:
            browser_mgr.stop()
        if server is not None:
            server.stop()


if __name__ == "__main__":
    sys.exit(main())
