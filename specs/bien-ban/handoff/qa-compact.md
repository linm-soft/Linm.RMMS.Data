# Handoff compact — qa

schemaVersion: 1
feature: bien-ban
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T19:55:11.000Z
taskId: task_39ffefd1
priorTaskId: task_9703644b
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A (search list + CTA pills · không in-page form)
contentHashPrior: sha256:bien-ban-dev-impl-20261120a
contentHash: sha256:bien-ban-qa-fail-20261119a

## Decisions
- changeScope: new_page · dual list BB-01 · GET patrol/petitions?kind=hanh-lang
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · --ios-phase=phase1_iphone · --skip-start
- A10-BFF: PASS · A11-LAUNCH: FAIL (simctl org.linmsoft.rmms code=4 · installed com.drvn.rmms.store)
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_skip=cấm · worker skip capture → Pending capture
- GAP: GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback / review · fix launch with --bundle-id=com.drvn.rmms.store · **cấm** QA rerun CLI

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | not captured |
| search | Tìm mã, tuyến, nội dung… | Text search | #bien-ban-search |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | toast pending |
| row.* | card | List card | toast detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake |
| guestLogin | Đăng nhập | Button primary | #guest-login |

## Screens / zones (ids only)
- DES-MOB-BB-LIST · BB-01 · BB-07 · `#sc-bien-ban` · `#row-bien-ban`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01
- PNG paths: — (missing)

## API / tasks (ids only)
- API-01 GET patrol/petitions?kind=hanh-lang · BFF proxy
- T-BB-QA-01 **FAIL** · T-BB-IOS/AND prior confirmed
- debt: child sheets toast-only · capture Pending

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/qa/store/bien-ban/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/qa/store/bien-ban/manifest.json
- e2e: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/qa/e2e/ios.yaml · android.yaml
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Review | After QA fail · fix_gaps / qa_fail_rollback |
| QA re-run | Pending capture only · --bundle-id=com.drvn.rmms.store |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · QA CLI ×2 · PASS visual without PNG

<!-- compact schemaVersion=1 role=qa feature=bien-ban taskId=task_39ffefd1 -->
