# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T12:50:00.000+07:00
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
analyHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
taskId: task_72bba26a
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- route_confirm: approve · `/cuc/thien-tai` · native `cuc-thien-tai` · api —
- mfe / be: native · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- T-IOS-HUB + T-AND-HUB = ready · T-BE-API/MIG = n/a
- twin pending_confirm: hoat-dong-thien-tai (cấm auto start · cấm gộp)
- cấm invent row `to` · listDeferred · Forecast* · typed CRUD · rpt-thien-tai
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phòng chống thiên tai | Text | LOOKUP stormTitle · cloud |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (storm) | Image | bg-storm-hq.jpg · decorative |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | no to · pending |
| rowForecast | Dự báo | PlaceholderRow | no to · pending |
| rowWork | Hoạt động | PlaceholderRow | no to · pending |
| rowResult | Kết quả | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-THIEN-TAI `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB` · data-testid=cuc-thien-tai
- DES-MOB-CUC-THIEN-TAI-HUB
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/ios/index.html#sc-cuc-thien-tai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/android/index.html#sc-cuc-thien-tai
- states: #guest · ?focus=stormDoc|stormForecast|stormWork|stormResult

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- Tasks: T-IOS-HUB ready · T-AND-HUB ready · T-BE n/a · T-QA-E2E pending
- AC: AC-HUB-01..07 · AC-OUT-01
- Gates: tz_na / xco_na / share_na
- enqueue twin: hoat-dong-thien-tai = pending_confirm
- OUT: invent hub API · invent row to · listDeferred · Forecast* · ERP · mfeStdUrl · gộp twin · e2e@TL

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/task/cuc-thien-tai.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
