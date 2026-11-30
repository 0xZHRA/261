# BRIEFING — 2026-11-30T14:04:10Z

## Mission
Build Milestone M5: Exam Bank (`course_bank.js`, `course_bank.json`, `figures/qbank/*`) and `Major 2 Review` (`sections/major2_review.html`, `figures/major2/*`) in `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo`.

## 🔒 My Identity
- Archetype: Sub-Orchestrator (`self`)
- Roles: orchestrator, user_liaison, human_reporter, successor
- Level: Sub-orchestrator (Milestone M5)
- Working directory: `c:\Users\acer\Desktop\Automation\Academic`
- Target repo: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo`
- State folder: `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\sub_orch_m5`
- Original parent: Project Orchestrator
- Original parent conversation ID: `a71a4838-513b-4025-bed5-9655d929ac2e`

## 🔒 My Workflow
- **Pattern**: Project Pattern (Step 2B Iteration Loop)
- **Scope document**: `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\PROJECT.md`
1. **Decompose**: Fits single Explorer -> Worker -> Verifier cycle (2B), starting with 2 parallel Explorers (Explorer 1: Exam Bank; Explorer 2: Major 2 Review).
2. **Dispatch & Execute**:
   - **Direct (iteration loop)**: 2 parallel Explorers -> Worker (or 2 disjoint Workers if needed, strictly within M5 write ownership) -> Parallel Verification Wave (1 Reviewer, 1 Challenger, 1 Forensic Auditor) -> Gate.
3. **On failure**: Retry -> Replace -> Skip (non-auditor only) -> Redistribute -> Redesign -> Escalate (last resort).
4. **Succession**: Self-succeed at 32 spawns.
- **Work items**:
  1. Exam Bank (`course_bank.js`, `course_bank.json`, `figures/qbank/*`) [pending]
  2. Major 2 Review (`sections/major2_review.html`, `figures/major2/*`) [pending]
- **Current phase**: 2 (Dispatch & Execute - Explorer Phase)
- **Current focus**: Parallel Explorers for Exam Bank & Major 2 Review

## 🔒 Key Constraints
- STRICT WRITE OWNERSHIP: ONLY write `course_bank.js`, `course_bank.json`, `figures/qbank/*`, `figures/major2/*`, `sections/major2_review.html`.
- NEVER modify `index.html`, `course_config.json`, `js/interactive_widgets.js`, or `sections/v1..v13/*`.
- DO NOT run `cdp_screenshot_audit.js` (port 9341 race). Use isolated Playwright probes against a temp copy of `index.html` in `%TEMP%` (cleaned afterward).
- Include `ORIGINAL_REQUEST.md` path verbatim in every subagent dispatch.
- Never reuse a subagent after it has delivered its handoff — always spawn fresh.
- Integrity mode: `development`. Mandatory integrity warning in Worker dispatch.

## Current Parent
- Conversation ID: `a71a4838-513b-4025-bed5-9655d929ac2e`
- Updated: 2026-11-30T14:04:10Z

## Key Decisions Made
- Dispatched 2 parallel Explorers as specified: `teamwork_explorer_m5_1` (Exam Bank) and `teamwork_explorer_m5_2` (Major 2 Review).

## Team Roster
| Agent | Type | Work Item | Status | Conv ID |
|-------|------|-----------|--------|---------|
| teamwork_explorer_m5_1 | teamwork_explorer | Exam Bank investigation & plan | in-progress | `f3df9097-e34b-4b4f-a154-d3d60e5f9998` |
| teamwork_explorer_m5_2 | teamwork_explorer | Major 2 Review & crop coords | in-progress | `cc992560-4888-45bb-96aa-fe19e0725fe7` |

## Succession Status
- Succession required: no
- Spawn count: 2 / 32
- Pending subagents: `f3df9097-e34b-4b4f-a154-d3d60e5f9998`, `cc992560-4888-45bb-96aa-fe19e0725fe7`
- Predecessor: none
- Successor spawned: not yet spawned
- Successor generation: none
- Successor state folder: none

## Active Timers
- Heartbeat cron: `94c51f09-c3a9-42e6-b2bb-a90dcf5cfea0/task-10`
- Safety timer: none

## Artifact Index
- `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\ORIGINAL_REQUEST.md` — Immutable user request
- `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\PROJECT.md` — Global project architecture & contracts
- `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\explorer_survey_2\major2_inventory.md` — Major 2 inventory
- `C:\Users\acer\.gemini\antigravity\scratch\teamwork\0ccc2ea2-e1df-42b6-afd9-3a6d72821963\.agents\teamwork\explorer_survey_2\source_inventory.md` — Local COE 202 source inventory
