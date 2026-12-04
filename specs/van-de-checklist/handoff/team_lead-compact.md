# Handoff compact — team_lead

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:40:00.000Z
taskId: task_ad587013
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: true
android_repo_confirm: true
be_repo_confirm: rmms
kit_missing_confirm: approve
contentHash: sha256:van-de-checklist-tl-sheet-20261120
priorSaHash: sha256:van-de-checklist-sa-sol-20261120
analyHash: sha256:van-de-checklist-ch-20261120

## Decisions
- changeScope: new_page (native BY-URL sheet · `/van-de/checklist` · DES-MOB-INC-CFG · **≠** van-de-moi ticks / van-de list)
- formPattern: pick→tabs/lines CRUD→confirm→reload (`#incCfgPage`) · Admin delete · offline soft only
- thisAction: Admin mẫu checklist only · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · IncidentChecklist + AssetTypes · Step 4b N/A · T-BFF/T-BE n/a · **cấm** invent `van-de*` / ERP.* / mfeStdUrl
- entry: van-de btnChecklist → `/van-de/checklist` · back → van-de · route_a · full screen · **cấm** bottom-sheet
- open questions: DEL/WIRE/NAV/PICK/CAT → Dev · DUAL-01 closed · none block TL DoR
- filter/export/toolbar/tabs: none (catalog Segment ≠ shell)
- peer: van-de=parent · van-de-moi=GET consumer keep · web-rmms-incident cite
- next: /agent-dev-ios (T-IOS-VDC) → /agent-dev-android (T-AND-VDC) → /agent-qa-mobile · e2eQa queued QA only
- TL cấm: implement code · e2e · yarn build/start:std · Step 4b / migration

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | LargeTitle | INC-CFG owns chrome |
| assetSearch/pick | Tìm loại TS · {name} | Text search · ListRow | GET asset-types · fold VN |
| tabs / checklist | tab.name · lines | Segment · EditRow | show · rename · up/down · Admin xóa |
| btnAddTab/Line | Thêm tab / hạng mục | Secondary / Primary | draft |
| checklist-confirm | Lưu / Xóa? | Confirm | name + Lưu/Hủy |
| delete | Xóa | RowAction danger | Admin only |
| export/CRUD typed | — | OUT | cấm invent |

## Screens / zones (ids only)
- #incCfgPage · INC-CFG · DES-MOB-INC-CFG · #assetSearch · #assetPickList · #tabs · #checklist · #checklist-confirm · #errorBanner · #btnAddTab · #btnAddLine
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/van-de/checklist`

## API / tasks (ids only)
- GET integration/asset-types · GET incident/checklist?assetTypeCode=
- POST/PATCH/DELETE incident/checklist/tabs · lines
- OUT: invent van-de* · ERP.* · Excel · Kind A–G · Step 4b · mfeStdUrl · van-de list / van-de-moi ticks
- **T-IOS-VDC** pending · **T-AND-VDC** pending · T-BE/T-KIT/T-BFF/T-BE-MIG n/a · T-QA-VDC pending
- SA map: T-VDC-IOS-01…03 · T-VDC-AND-01…03 → T-IOS-VDC / T-AND-VDC
- Device AC: Offline soft · JWT Admin delete · Dual · GPS/Camera/Map n/a

## real-data
- §A/B: yes · §D map: none · §E: pick→catalog→draft→write→reload · Admin delete · BFF live · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/task/van-de-checklist.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/STATUS.md
