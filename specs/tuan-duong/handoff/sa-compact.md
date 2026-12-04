# Handoff compact — sa

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:50:00.000Z
taskId: task_568c4ead
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
bffContentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorDesignHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## Decisions
- changeScope: new_page (hub PatrolHubPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- domain: Patrol · reuse `patrol/sessions` + `check-ins` + `start-options` · BFF catch-all · Step 4b SKIP
- thisAction: Hub only · GET×3 + POST begin-shift · **không** POST check-in / PUT ket-ca trên hub
- mfe / be: native_dual · **cấm** mfeStdUrl · invent TuanDuongController · App→Mobile.Bff only
- empty: live-only [] / hero «—» · **cấm** sample / re-scan
- offline: badge local pendingCount · POST block + toast · **cấm** invent queue API
- GPS: pin handoff · không block load · optional Note encode · **cấm** fake
- gates: TZ display-local/write-UTC-ISO · XCO forward-only · SHARE n/a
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
| today.* | Hôm nay | List expand | sessions+check-ins → detail |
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
- API-01 GET patrol/sessions (self|staff)
- API-02 GET patrol/check-ins
- API-03 GET patrol/sessions/start-options
- API-04 POST patrol/sessions (begin-shift)
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / POST check-in trên hub · FilterBar · Activity
- T-TD-IOS-01..04 · T-TD-AND-01..04 · T-TD-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
