# Handoff compact — sa

schemaVersion: 1
feature: cuc-thong-tin
packKind: hub
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:42:00.000Z
contentHash: sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_666bfe92)
- mfe / be: native · URL-MAP `/cuc/thong-tin` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A · API catalog: none
- entity / migration: none / none · Step 4b N/A
- TZ / XCO / SHARE: tz_na · xco_na · share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- siblings pending_confirm: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so
- next: team_lead · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | LOOKUP infoTitle ≥16 · no API |
| bandPhoto | road band | Image | decorative · map:none |
| rowNet | Hệ thống đường bộ thuộc Cục… | HubRow | → cuc-mang-luoi |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | → cuc-tai-san |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | → cuc-ban-do-so |
| navBack | Quay lại | BackButton | → cuc |

## Screens / zones (ids only)
- DES-MOB-CUC-INFO `#sc-cuc-thong-tin` · `LAY-M2` · `data-testid=cuc-info` · Pattern=Hub
- tabs: none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin
- peerStdUrl: —

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- entity/migration: none · TZ/XCO/SHARE: tz_na/xco_na/share_na
- enqueue: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so = pending_confirm
- later Dev: /agent-dev-ios + /agent-dev-android
- next: /agent-team-lead-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/STATUS.md
