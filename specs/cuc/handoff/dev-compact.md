# Handoff compact — dev

schemaVersion: 1
feature: cuc
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:35:00.000Z
taskId: task_1d911d50
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page (native hub `/cuc`)
- formPattern: N/A (hub · no submit)
- mfeStdUrl: — (**cấm**)
- build PASS: iOS xcodegen+xcodebuild iPhone 17 Pro Max · Android assembleDebug · BFF dotnet build
- APIs: none · BFF none · Step 4b N/A · **cấm ERP.***
- auth: doorInfo/work guest → loginNextPath · doorHot public
- siblings: toast only (pending_confirm) · **cấm** implement body
- debt: post-login next→sibling chưa ship · AltRoute AutoMirrored warn
- open questions: none
- next: `/agent-qa*` (e2eQa queued · **cấm** e2e ở Dev)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP |
| brandOrgEn | Vietnam Road Administration | Text | LOOKUP |
| brandMark | AI-RMMS | Text | LOOKUP |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | auth |
| doorWork | Hoạt động QL/BT đường bộ | HubDoor | auth · Lock |
| doorHot | Đường dây nóng | HubDoor | public |

## Screens / zones (ids only)
- `#sc-cuc` · `LAY-M1` · DES-MOB-CUC · BRAND · DOORS
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- T-IOS-CUC done · T-AND-CUC done · T-BE n/a · T-KIT n/a
- Gates: tz_na · xco_na · share_na

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/task/cuc.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
