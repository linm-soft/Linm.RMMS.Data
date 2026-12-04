# Handoff compact — design

schemaVersion: 1
feature: cuc-thong-tin
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T00:00:00.000Z
contentHash: sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- mfe / be: native · URL-MAP `/cuc/thong-tin` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- hashSkip: yes · cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- siblings pending_confirm: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so
- next: SA · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | LOOKUP infoTitle ≥16 |
| bandPhoto | road band | Image | decorative · map:none |
| rowNet | Hệ thống đường bộ thuộc Cục… | HubRow | → cuc-mang-luoi · RoadMark |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | → cuc-tai-san · BridgeMark |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | → cuc-ban-do-so · Pin · data-field=map |
| navBack | Quay lại | BackButton | → cuc |

## Screens / zones (ids only)
- DES-MOB-CUC-INFO `#sc-cuc-thong-tin` · `LAY-M2` · `data-testid=cuc-info` · Pattern=Hub
- tabs: none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin
- peerStdUrl: — (native)
- real_view_parity: v1
- Grid/Report AC: N/A · Leave: N/A

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so = pending_confirm
- later Dev: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/review/demo-parity.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/STATUS.md
