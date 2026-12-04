# Handoff compact — review

schemaVersion: 1
feature: bien-ban
packKind: list
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T03:00:00.000Z
taskId: task_9b30fc86
priorTaskId: task_39ffefd1
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A (search list + CTA pills · không in-page form)
review_confirm: fix_gaps
contentHashPrior: sha256:bien-ban-qa-fail-20261119a
contentHash: sha256:bien-ban-review-fixgaps-20261120a

## Decisions
- changeScope: new_page · dual list BB-01 · GET patrol/petitions?kind=hanh-lang
- Spec/Dev product align: **PASS** · VERIFY iOS/Android/BFF PASS · route_a Field→`#sc-bien-ban`
- QA e2e: **FAIL** · A11-LAUNCH · CLI default `org.linmsoft.rmms` ≠ app `com.drvn.rmms.store`
- Visual: SKIP (no CORE) · **cấm** PASS static
- review_confirm: **fix_gaps** · **không** Dev rewrite · **không** re-open design/sa
- GAP: GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01
- debt: child sheets toast · siblings enqueue · **cấm** invent
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: QA Pending capture `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** review e2e

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | artifact PASS |
| search | Tìm mã, tuyến, nội dung… | Text search | artifact PASS |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | toast pending |
| row.* | card | List card | artifact PASS |
| empty/error/loading | states | Empty/Error/Loading | cấm fake |
| guestLogin | Đăng nhập | Button primary | !auth |
| export / filter chips | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-BB-LIST · BB-01 · BB-07 · `#sc-bien-ban` · `#row-bien-ban`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01
- PNG paths: — (missing · GAP-MOB-E2E-VIS-01)

## API / tasks (ids only)
- API-01 GET patrol/petitions?kind=hanh-lang · BFF proxy · LIVE
- T-BB-IOS/AND **done** · T-BB-QA-01 **FAIL** · T-BE n/a
- next: `/agent-qa-mobile` Pending capture only · correct store ids

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/review/findings.md
- meta: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/review/REVIEW-META.json
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/qa/store/bien-ban/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | Pending capture · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · then CORE visual |
| Dev | no rewrite unless new product GAP |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e ở review · PASS visual without PNG · Dev rollback for CLI gap

<!-- compact schemaVersion=1 role=review feature=bien-ban taskId=task_9b30fc86 -->
