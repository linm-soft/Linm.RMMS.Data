# Handoff compact — team_lead

schemaVersion: 1
feature: cuc
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:20:00.000Z
taskId: task_c1a4a014
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page (native · URL-MAP `/cuc` · api —)
- formPattern: N/A (hub · no submit)
- ios_repo_confirm / android_repo_confirm: confirm
- route_confirm: approve (slug `cuc` · deep link `/cuc` · `#sc-cuc` / `LAY-M1` · content · shell-tabs shared_kit)
- scaffold_new: N/A · T-KIT n/a (reuse) · T-BE n/a (Step 4b N/A · BFF none)
- mfe / be: native dual · **cấm ERP.*** · **cấm mfeStdUrl**
- thisAction: hub only · siblings pending_confirm (cấm gộp GAP-MOB-ACT-01/02)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP static |
| brandOrgEn | Vietnam Road Administration | Text | LOOKUP static |
| brandMark | AI-RMMS | Text | hero |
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
- peerStdUrl=— · real_view_parity=v1

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- T-IOS-CUC · devSlash=/agent-dev-ios · deps=—
- T-AND-CUC · devSlash=/agent-dev-android · deps=—
- T-BE n/a · T-KIT n/a
- Gates: tz_na · xco_na · share_na · offline hub open · no queue
- siblings: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong = pending_confirm
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/task/cuc.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/html-to-native-map.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
