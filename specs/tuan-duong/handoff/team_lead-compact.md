# Handoff compact — team_lead

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:00:00.000Z
taskId: task_890e01d0
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorDesignHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorSaHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
bffContentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## Decisions
- changeScope: new_page (hub PatrolHubPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- route_confirm: route_a (`/tuan-duong` · alias `/field/tuan-duong` → `#sc-tuan-duong`)
- thisAction: Hub only · GET×3 + POST begin-shift · **không** POST check-in / PUT ket-ca trên hub
- mfe / be: native_dual · **cấm** mfeStdUrl · invent TuanDuongController · App→Bff only · Step 4b SKIP · T-BE n/a
- empty: live-only [] / hero «—» · **cấm** sample
- offline: badge local pendingCount · POST block + toast · **cấm** invent queue API
- GPS: pin handoff · không block load · **cấm** fake
- kit: reuse hub dual · kit_missing_confirm N/A · **không** T-KIT-*
- peer: cite patrol-home · **cấm** overwrite · **≠** Activity
- siblings: mo-ca/diem-tuan*/detail/lich-su/ket-ca/cham-cong/ban-do/phan-anh/camera/giam-sat/luu-tru/tuan-kiem (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | LOOKUP |
| navSync | Lưu trữ | IconButton | → luu-tru · badge offline |
| segPatrol/Attendance | Segment | Segment | idx0 this · idx1 cham-cong |
| hero.* | Ca / empty | Hero+Progress+Signal | GET sessions · OS net |
| startOptions | Bắt đầu ca | ListRow | GET options → POST |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere / CheckIn / Map | CTAs | Button | GPS / siblings |
| kpi.* | 3 KPI | KpiStrip | derived / — |
| today.* | Hôm nay | List expand | → detail |
| quick.* | Thao tác nhanh | ListRow | roleCaps |
| staff.* | Ca nhân sự | Search+List | !ordinary |
| toast.* | load/start/checkIn | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TD-HUB `#sc-tuan-duong` · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html#sc-tuan-duong
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html#sc-tuan-duong
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/tuan-duong`

## API / tasks (ids only)
- API-01 GET patrol/sessions · API-02 GET check-ins · API-03 GET start-options · API-04 POST begin-shift
- T-TD-IOS-01..04 pending · T-TD-AND-01..04 pending · T-BE n/a · T-TD-QA-01 queued
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / POST check-in trên hub · FilterBar · Activity · Step 4b
- Gaps: GAP-MOB-TD-HUB-01..05 → Dev
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/task/tuan-duong.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
