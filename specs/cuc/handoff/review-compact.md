# Handoff compact — review

schemaVersion: 1
feature: cuc
packKind: hub
role: review
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:37:04.000Z
taskId: task_e260c7ee
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page (hub `/cuc`)
- formPattern: N/A
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=3 · Must align OPEN · security P0=0
- mfe / be: native · BFF none · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · rồi review lại · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP OK |
| brandMark | AI-RMMS | Text | LOOKUP OK |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | auth · toast sibling |
| doorWork | Hoạt động QL/BT đường bộ | HubDoor | auth · Lock |
| doorHot | Đường dây nóng | HubDoor | public |

## Screens / zones (ids only)
- `#sc-cuc` · DES-MOB-CUC · BRAND · DOORS
- PNG: **none** · store empty
- reviewUrlIos=…/prototype/ios/index.html#sc-cuc
- reviewUrlAndroid=…/prototype/android/index.html#sc-cuc

## API / tasks (ids only)
- FormMode↔API: N/A · API none
- T-IOS-CUC / T-AND-CUC: prior Dev PASS
- T-QA-CUC: FAIL · T-REVIEW-ALIGN: FAIL
- siblings: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong = pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/qa/store/cuc/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
