# Handoff compact — review

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T12:10:00.000Z
taskId: task_7549bfee
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
analyHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
priorQaHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile
review_confirm: fix_gaps

## Decisions
- changeScope: new_page (native hub · ActivityHome · **cấm** form/submit / asset row / ERP.*)
- formPattern: N/A · BFF none · Step 4b N/A · **cấm** mfeStdUrl
- Spec/Dev hash chain: **aligned** (a4970ae4…) · versionGate OK
- QA prior: **fail** · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- review_confirm: **fix_gaps** (autoApprove closes gate · **không** ship approve)
- F-HD-01 P0 e2e adb · F-HD-02 P0 no CORE PNG · F-HD-03 P2 hero debt · F-HD-04 siblings · F-HD-05 inventory OK
- next: `/agent-qa-mobile` re-run (Pixel_2 attached) · **cấm** re-Dev trừ code gap mới
- open questions: none
- mfe / be: native · BFF none · **cấm ERP.***
- DoR: **PASS** (findings+compact) · verdict fix_gaps · queue **completed**

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 · OK |
| heroPhoto | home hero | ImageHero | gradient debt P2 |
| rowPlan…rowReport | 6 HubRow | HubRow | toast siblings · OK |
| navBack | Quay lại | BackButton | → trang-chu · OK |
| guestGate | (auth) | Navigate | next=/cuc/dbvn · OK |

## Screens / zones (ids only)
- DES-MOB-HD · DES-MOB-HD-HERO · DES-MOB-HD-ROWS · `#sc-hoat-dong` · LAY-HUB
- PNG: **none** · visual blocked
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · T-BE n/a
- T-HD-IOS/AND-HUB/NAV/AUTH: Dev PASS
- T-HD-QA: **fail** → re-QA
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/review/findings.md

## VERIFY
- Spec/SA/TL/Dev consistency: PASS
- QA e2e + visual: **FAIL** → fix_gaps
- **cấm** e2e/build/start:std ở Review

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/qa/store/hoat-dong/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | Re-run e2e-qa-mobile · adb device · capture A3/P6 · clear F-HD-01/02 |
| Dev | Only if new code gap after re-QA |

<!-- compact schemaVersion=1 role=review feature=hoat-dong taskId=task_7549bfee -->
