# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T13:55:00.000+07:00
contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
analyHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
taskId: task_60058dfe
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- route_confirm: approve · `/cuc/atgt` · native `cuc-atgt` · api —
- mfe / be: native · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- T-IOS-HUB + T-AND-HUB = ready · T-BE-API/MIG = n/a
- twin pending_confirm: hoat-dong-atgt (cấm auto start · cấm gộp)
- cấm invent row `to` · listDeferred · Safety* · typed CRUD · hub API
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (safety) | Image | bg-safety-hq.jpg · decorative |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-ATGT `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` · data-testid=cuc-atgt
- DES-MOB-CUC-ATGT-HUB
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt
- states: #guest · ?focus=safetyReport|safetyResult

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- Tasks: T-IOS-HUB ready · T-AND-HUB ready · T-BE n/a · T-QA-E2E pending
- AC: AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT
- Gates: tz_na / xco_na / share_na
- enqueue twin: hoat-dong-atgt = pending_confirm
- OUT: invent hub API · invent row to · listDeferred · Safety* · ERP · mfeStdUrl · gộp twin · e2e@TL

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/task/cuc-atgt.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/STATUS.md
