# Original User Request
## Initial Request — 2026-11-30T11:52:36Z
Build a dedicated COE 202 personal study and exam-mastery portal in the `0xZHRA/COE202` GitHub repository (`https://github.com/0xZHRA/COE202.git`) and deploy it live, using the blueprint and starter kit in `C:\Users\acer\Desktop\Automation\Academic\playground` (`https://github.com/0xZHRA/playground.git`).

Integrity mode: development

Reference material:
- Blueprint & starter kit: `C:\Users\acer\Desktop\Automation\Academic\playground` (`AGENT_HANDOFF.md`, `ARCHITECTURE.md`, `templates/portal_shell.html`, `prompts/`, `scripts/`)
- Target repository: `https://github.com/0xZHRA/COE202.git` (required Git commit author: `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`)
- Local COE 202 source roots to exhaustively research: `C:\Users\acer\Desktop\Automation\Academic` (including `NotebookLM_COE202`, `ChatGPT_Drag_And_Drop\02_COE202`, `Ayman_Abdelrahim_Lectures`, and all other COE 202 folders), `C:\Users\acer\Desktop\Automation\etc files`, and Antigravity brain/conversation artifacts referencing `"COE 202 Exam Regrade Review"`.

## Requirements

### R1. Exhaustive Source Research & Full Syllabus Coverage
Thoroughly research all COE 202 files, old exams, exam banks, questions, examples, sources, materials, and notes across the local source roots, and build dedicated material pages covering every chapter of the COE 202 syllabus without missing any topic. Ground all content in the local course files first; where local notes for a syllabus topic are sparse or missing, cover those topics using standard COE 202 curriculum concepts aligned to the syllabus.

### R2. Deeply Simplified, Multi-Angle Explanations
Write explanations in plain, supportive, step-by-step language tailored for a student struggling with COE 202. Never assume intimidating leaps or skip intermediate reasoning; explain difficult concepts multiple ways (for example, intuition, concrete trace, and step-by-step walkthrough) until the concept is clear.

### R3. Interactive Visuals, Figures & Embedded Exam-Style Problems
Include visual figures, diagrams, and interactive simulations/widgets across the material pages so the student can see and manipulate concepts directly rather than reading theory alone. Fill the actual chapter/material pages themselves—not only the Exam Bank—with worked examples and exam-style problems paired directly with the concepts so the student can immediately connect lessons to exam questions, alongside the dedicated Exam Bank page.

### R4. Minimalistic Scroll Progress Bar & Portal Navigation
Include a minimalistic page progress bar across portal pages that tracks page scroll completion, integrated cleanly with the portal layout and navigation from the `0xZHRA/playground` blueprint.

### R5. Major 2 Review Page with Annotated Paper Crops
Create a dedicated page named `Major 2 Review` that:
1. Begins by listing every Major 2 question where even 1 point was deducted.
2. For each deducted question, walks through the student's submitted solution carefully step by step and explains what was done.
3. Points out the exact part that was wrong, displaying annotated paper images with red boxes or circles marking the specific erroneous parts on the student's paper.
4. Presents and explains a better/correct solution step by step.
Annotate and review all deducted questions found in the local files and conversation artifacts, and explicitly flag on the page if any Major 2 paper page or deduction record cannot be located locally.

### R6. Repository Push & Live Deployment
Commit and push the entire portal cleanly into `https://github.com/0xZHRA/COE202.git` (using Git author `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`; no permanent separate local clone folder is required in the user's workspace) and deploy the portal live (for example, via GitHub Pages or Vercel).

## Verification Resources
- Blueprint documentation and verification scripts/guidelines in `C:\Users\acer\Desktop\Automation\Academic\playground` (`0xZHRA/playground`), used as the sole reference portal/kit.

## Acceptance Criteria

### Content & Syllabus Completeness
- [ ] An inventory of all COE 202 syllabus chapters and researched local sources maps 1:1 to published chapter pages, plus the Exam Bank and `Major 2 Review` pages, with no syllabus chapter omitted.
- [ ] Every chapter/material page contains step-by-step simplified explanations (with multi-angle breakdowns for complex topics), at least one working interactive visual/figure/simulation, and worked exam-style problems embedded directly inside the lesson page.

### Major 2 Review Verification
- [ ] The `Major 2 Review` page starts with a complete list of every Major 2 question with at least 1 deducted point found locally (and explicitly flags any missing paper pages or deduction records if any were absent).
- [ ] Every deducted question section on `Major 2 Review` includes: (1) step-by-step explanation of the student's solution, (2) the student's paper image(s) annotated with visible red boxes or circles around the exact error, and (3) a step-by-step explanation of a better/correct solution.

### UI, Rendering & Functional Verification
- [ ] Every portal page renders a minimalistic scroll progress bar whose width/percentage updates accurately from 0% to 100% as the page is scrolled.
- [ ] Automated checks (including any validation scripts from `0xZHRA/playground` and headless browser verification across desktop and mobile viewports) confirm zero broken links, zero missing images/assets, zero console/runtime errors, properly rendered math/diagrams, and functioning interactive controls across all pages.

### Repository & Live Deployment Verification
- [ ] All portal source and assets are committed and pushed to `https://github.com/0xZHRA/COE202.git` with author `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`, leaving no unwanted permanent clone folder in the user's workspace.
- [ ] The live deployed portal URL (GitHub Pages or Vercel) returns HTTP 200 and passes end-to-end browser verification of navigation, chapter visuals, scroll progress bar, Exam Bank, and `Major 2 Review`.
