# Handoff compact — po

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:40:00.000Z
taskId: task_204f1345

## Decisions
- changeScope: new_page (hub · PatrolHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · POST begin-shift only · ket-ca = sibling)
- mfe / be: BY-URL `/tuan-duong` → PatrolHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent TuanDuongController · **cấm** mfeStdUrl
- CTA/nav: mo-ca · diem-tuan* · detail · lich-su · ket-ca · cham-cong · ban-do-tuan · phan-anh · camera-tuan · giam-sat · luu-tru · tuan-kiem redirect
- peer: cite patrol-home · **cấm** overwrite · **≠** cuc/hoat-dong Activity
- DoD: live GET sessions+check-ins+start-options · empty=`—` · toast on fail · POST begin-shift §B · ordinary ẩn staff
- open questions: none · autoApprove ON · e2eQa queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | LOOKUP |
| navSync | Lưu trữ | IconButton | → luu-tru · badge |
| segPatrol/Attendance | Segment | Segment | idx0 this · idx1 cham-cong |
| hero.* | Ca / empty | Hero+Progress+Signal | live DTO · cấm sample |
| startOptions | Bắt đầu ca | ListRow | POST sessions |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere / CheckIn / Map | CTAs | Button | GPS / siblings |
| kpi.* | 3 KPI | KpiStrip | derived |
| today.* | Hôm nay | List expand | → detail |
| quick.* | Thao tác nhanh | ListRow | roleCaps |
| staff.* | Ca nhân sự | Search+List | !ordinary |
| toast.* | load/start/checkIn | Toast | cấm alert |

## Screens / zones (ids only)
- sc-patrol-home · #sc-tuan-duong · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tuan-duong` · alias `/field/tuan-duong`
- Device AC: iOS sim 6.9" + Android emulator · dual §B · GPS không block load

## API / tasks (ids only)
- GET patrol/sessions (self|staff) · GET patrol/check-ins · GET patrol/sessions/start-options · POST patrol/sessions (begin-shift)
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / FilterBar trên hub · gộp Activity · mock hero
- sibling enqueue: mo-ca/diem-tuan/session-diem-tuan/detail/lich-su/ket-ca/cham-cong/ban-do-tuan/phan-anh/camera-tuan/giam-sat/luu-tru/tuan-kiem=pending_confirm
- T-*: (TL next) · Step 4b N/A · e2e = QA only
- analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## real-data
- §A/B: yes · §D map: none · §E: session lifecycle (active/empty/begin-shift/409)

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-bff-endpoints.md
- prior-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
