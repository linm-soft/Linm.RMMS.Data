# Handoff compact — design

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T05:42:15.000Z
taskId: task_755e2468
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
analyHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent row `to`)
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/cuc/thien-tai` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twin: hoat-dong-thien-tai = pending_confirm · cấm invent route
- CTA: 4 PlaceholderRow no-op · hero decorative ≠ map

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
- board: ios/index.html · android/index.html
- states: #guest · ?focus=stormDoc|stormForecast|stormWork|stormResult

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- AC: AC-HUB-01..07 · AC-OUT-01
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- OUT: invent hub API · invent row to · listDeferred · Forecast* · ERP · mfeStdUrl · gộp twin

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
