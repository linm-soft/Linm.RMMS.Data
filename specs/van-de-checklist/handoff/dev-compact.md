# Handoff compact — dev

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:15:00.000Z
taskId: task_47b49ec2
autoApprove: ON
e2eQa: ON
analyHash: sha256:van-de-checklist-ch-20261120
bffContentHash: sha256:van-de-checklist-bff-20261120
priorSaHash: sha256:van-de-checklist-sa-sol-20261120

## Decisions
- changeScope: new_page (sheet INC-CFG · `/van-de/checklist` · pick→tabs/lines CRUD→confirm→reload · **cấm** Kind A–G / invent van-de* / ERP.* / mfeStdUrl / bottom-sheet)
- formPattern: DES-MOB-INC-CFG · `#incCfgPage` owns chrome · Admin delete packageCode
- thisAction: dual native ship T-IOS-VDC + T-AND-VDC · toast stub replaced · van-de-moi GET ticks keep
- ownership: UI iOS+Android · BFF proxy catch-all live · Step 4b N/A · T-BE/T-BFF n/a
- verify: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- GAP closed: DEL/WIRE/NAV/PICK/CAT · DUAL-01 already closed Design
- OUT: invent van-de* API · ERP.* · Excel · e2e Dev · mfeStdUrl
- open questions: none
- next: /agent-qa-mobile · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | LargeTitle/TopBar | — |
| assetSearch/pick | Tìm loại TS · {name} | Text search · ListRow | GET asset-types · fold VN |
| tabs / checklist | tab.name · lines | Segment · EditRow | GET checklist · PATCH show/sort/name |
| btnAddTab/Line | Thêm tab / hạng mục | Secondary / Primary | POST tabs\|lines |
| checklist-confirm | Lưu / Xóa? | Confirm | POST\|PATCH\|DELETE |
| delete | Xóa | RowAction danger | DELETE · Admin only |
| errorBanner | fail/403/offline | Banner | — |

## Screens / zones (ids only)
- `#incCfgPage` · INC-CFG · DES-MOB-INC-CFG · `#assetSearch` · `#assetPickList` · `#tabs` · `#checklist` · `#checklist-confirm` · `#errorBanner` · `#btnAddTab` · `#btnAddLine`
- route `/van-de/checklist` · entry van-de btnChecklist · back → van-de
- mfeStdUrl=cấm · peerStdUrl= — · demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET integration/asset-types
- GET incident/checklist?assetTypeCode=
- POST/PATCH/DELETE incident/checklist/tabs[/{id}]
- POST/PATCH/DELETE incident/checklist/lines[/{id}]
- T-IOS-VDC · T-AND-VDC **done** · T-BE/T-BFF n/a · T-QA-VDC pending
- next: /agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/STATUS.md
