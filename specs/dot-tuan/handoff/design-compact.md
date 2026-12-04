# Handoff compact — design

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:10:00.000Z
taskId: task_210366c2
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
hashSkip: yes

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub · ket-ca / petitions = siblings)
- kit_missing_confirm: N/A · reuse hub kit dual (cite tuan-duong · WaveDHub)
- mfe / be: native_dual · BFF patrol proxy · **cấm** ERP.* · invent DotTuanController · mfeStdUrl
- peer: cite tuan-duong · web-rmms-mobile-d · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | shell · Back→tuan-duong |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | PatrolSessionDto |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | → tuan-duong-ket-ca |
| btnPetitions | Sổ kiến nghị | SecondaryButton | → kien-nghi |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-DT-HUB `#sc-dot-tuan` · card.* · btnClose/Petitions/Inspect · empty/loading/error
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/dot-tuan`

## API / tasks (ids only)
- GET patrol/sessions (active self · filter road)
- OUT: invent dot-tuan ctrl · ERP · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity · mock session
- Gaps: GAP-MOB-DT-HUB-01..05 · GAP-MOB-DT-PEER-01 PASS design · Step 4b N/A
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
