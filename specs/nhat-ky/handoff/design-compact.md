# Handoff compact — design

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:10:00.000Z
taskId: task_840e266c
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:nhat-ky-control-hint-20261120
analyHash: sha256:nhat-ky-control-hint-20261120
hashSkip: yes

## Decisions
- changeScope: new_page (hub · JournalEntryPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub resolver · journal POST/PUT = siblings)
- kit_missing_confirm: N/A · reuse shell kit dual (Empty · PrimaryButton · Toast)
- mfe / be: native_dual · BFF patrol proxy · **cấm** ERP.* · invent NhatKyController · mfeStdUrl
- peer: cite web-rmms-cam-journal · **cấm** overwrite · **≠** cong-viec-nhat-ky
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | GET boot |
| emptyTitle/Body | Chưa có ca / Mở ca… | Empty | no road |
| btnBackPatrol | Về tuần đường | PrimaryButton | → tuan-duong |
| sessionPick | (hidden) | — | pick → replace |
| loadError | Không tải được ca | Error | cấm fake |
| list/form/export | — | OUT | siblings |

## Screens / zones (ids only)
- DES-MOB-NK-HUB `#sc-nhat-ky` · TD-04 · loading · empty · error · hit-redirect
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html#sc-nhat-ky
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html#sc-nhat-ky
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/nhat-ky`

## API / tasks (ids only)
- GET patrol/sessions (Đang tuần · self · pageSize=50) · pick road → replace session
- OUT: invent nhat-ky ctrl · journal write trên hub · ERP · mfeStdUrl · FilterBar · fake session
- Gaps: GAP-MOB-NK-HUB-01..06 PASS design · Step 4b N/A
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
