# Handoff compact — sa

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T05:48:00.000Z
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
analyHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
taskId: task_bebca8cb
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form · no submit)
- solution_confirm: approve (autoApprove=ON · task_bebca8cb)
- mfe / be: native · URL-MAP `/cuc/thien-tai` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A · API catalog: none
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a (hero ≠ map)
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- twin pending_confirm: hoat-dong-thien-tai (cấm auto start · cấm gộp)
- cấm invent row `to` · listDeferred · Forecast* · typed CRUD · rpt-thien-tai bind · StormHubController
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android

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
- peerStdUrl=—
- states: #guest · ?focus=stormDoc|stormForecast|stormWork|stormResult

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- AC: AC-HUB-01..07 · AC-OUT-01
- Tasks: T-HUB-UI|SA|TL|DEV-IOS|DEV-AND|QA
- next: /agent-team-lead-mobile
- enqueue twin: hoat-dong-thien-tai = pending_confirm
- OUT: invent hub API · invent row to · listDeferred · Forecast* · ERP · mfeStdUrl · gộp twin

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
