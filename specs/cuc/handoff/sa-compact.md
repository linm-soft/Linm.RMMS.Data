# Handoff compact — sa

schemaVersion: 1
feature: cuc
packKind: hub
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:06:55.000Z
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_1f3a60c3)
- mfe / be: native · URL-MAP `/cuc` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- siblings pending_confirm: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP static |
| brandOrgEn | Vietnam Road Administration | Text | LOOKUP static |
| brandMark | AI-RMMS | Text | LOOKUP static |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | → cuc-thong-tin · auth |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor | → cuc-dbvn · auth · Lock |
| doorHot | Đường dây nóng | HubDoor | → cuc-duong-day-nong |

## Screens / zones (ids only)
- DES-MOB-CUC `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home`
- DES-MOB-CUC-BRAND · DES-MOB-CUC-DOORS
- tabs: none (content) · shell-tabs shared_kit
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- enqueue siblings: pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
