# Handoff compact — data_analy

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:32:00.000Z
taskId: task_c10bacd4

## Decisions
- changeScope: new_page (hub · PatrolHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · POST begin-shift only · mo-ca/ket-ca = siblings)
- mfe / be: BY-URL `/tuan-duong` → PatrolHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent TuanDuongController
- CTA/nav: mo-ca · diem-tuan* · detail · lich-su · ket-ca · cham-cong · ban-do-tuan · phan-anh · camera-tuan · giam-sat · luu-tru · tuan-kiem redirect
- peer: cite patrol-home · **cấm** overwrite · **≠** cuc/hoat-dong tuan-duong Activity
- open questions: none blocking · GAP-MOB-TD-HUB-01..05 tracked in control-hint

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | LOOKUP |
| navSync | Lưu trữ | IconButton | → luu-tru · badge |
| segPatrol/Attendance | Segment | Segment | idx0 this · idx1 cham-cong |
| hero.* | Ca đang chạy / empty | Hero+Progress | live DTO · cấm sample |
| startOptions | Bắt đầu ca | ListRow | POST sessions |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere / CheckIn / Map | CTAs | Button | GPS / siblings |
| kpi.* | 3 KPI | KpiStrip | derived |
| today.* | Hôm nay | List expand | sessions+check-ins |
| quick.* | Thao tác nhanh | ListRow | roleCaps |
| staff.* | Ca nhân sự | Search+List | !ordinary |
| toast.* | load/start/checkIn | Toast | cấm alert |

## Screens / zones (ids only)
- sc-patrol-home · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · `#sc-tuan-duong`
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tuan-duong` · alias `/field/tuan-duong`

## API / tasks (ids only)
- GET patrol/sessions (self|staff) · GET patrol/check-ins · GET patrol/sessions/start-options · POST patrol/sessions (begin-shift)
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / POST check-in trên hub · gộp Activity
- sibling enqueue: mo-ca/diem-tuan/session-diem-tuan/detail/lich-su/ket-ca/cham-cong/ban-do-tuan/phan-anh/camera-tuan/giam-sat/luu-tru/tuan-kiem=pending_confirm
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: session lifecycle (active/empty/begin-shift)

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tuan-duong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
