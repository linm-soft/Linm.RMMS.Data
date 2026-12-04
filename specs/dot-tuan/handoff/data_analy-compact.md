# Handoff compact — data_analy

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:00:00.000Z
taskId: task_855c7752

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub · ket-ca / petitions = siblings)
- mfe / be: BY-URL `/dot-tuan` → WaveDHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent DotTuanController
- CTA/nav: tuan-duong-ket-ca · kien-nghi · tuan-kiem · back tuan-duong
- peer: cite tuan-duong · web-rmms-mobile-d · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- API: GET patrol/sessions status=Đang tuần audience=self · client filter Tuần đường
- open questions: none blocking · GAP-MOB-DT-HUB-01..05 · GAP-MOB-DT-PEER-01 in control-hint

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | shell |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | PatrolSessionDto |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | → tuan-duong-ket-ca |
| btnPetitions | Sổ kiến nghị | SecondaryButton | → kien-nghi |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |

## Screens / zones (ids only)
- D-00 · `#sc-dot-tuan`
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/dot-tuan`

## API / tasks (ids only)
- GET patrol/sessions (active self · filter road)
- OUT: invent dot-tuan ctrl · ERP · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity
- sibling enqueue: tuan-duong-ket-ca/kien-nghi/kien-nghi-moi/kien-nghi-detail/tuan-kiem=pending_confirm
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: loading/empty/active/paused/fail

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/dot-tuan.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
