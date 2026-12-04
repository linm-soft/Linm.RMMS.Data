# Handoff compact — sa

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T23:00:00.000Z
taskId: task_1dae112c
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
bffContentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
priorDesignHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
analyHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8

## Decisions
- changeScope: new_page (hub InspectHubPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub · **không** POST trên hub · mo-dot/ket-ca = siblings)
- domain: Patrol · reuse `patrol/sessions` + `start-options` · BFF catch-all · Step 4b SKIP
- thisAction: Hub only · GET sessions (active+ended) + start-options · **không** POST/PUT/findings trên hub
- mfe / be: native_dual · **cấm** mfeStdUrl · invent TuanKiemController · App→Mobile.Bff only
- empty: live-only [] / hero «—» · **ẩn** CheckInCount (GAP-TK-CTX-05) · **cấm** sample / re-scan
- offline: GET fail → toast · **cấm** invent queue API
- GPS: N/A hub · không block load · diem-tuan sibling
- gates: TZ display-local/write-UTC-ISO · XCO forward-only · SHARE n/a
- peer: cite tuan-duong · **cấm** overwrite · **≠** Activity
- siblings: mo-dot/detail/nhom/viec/so/so-line/ket-ca/diem-tuan/tan-suat (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần kiểm | LargeTitle | LOOKUP |
| inspect-hero | Ca / idle / multi | Hero | GET active · ẩn checkInCount |
| btn-open-inspect | Mở ca / Thêm ca | PrimaryButton | → tuan-kiem-mo-dot |
| inspect-assigned-routes | Tuyến giao | ListRow | GET start-options |
| inspect-work | Việc ×6 | QuickGrid | siblings · needSession |
| inspect-active | Đợt đang kiểm | CardList | → detail |
| inspect-ended | Đã kết thúc hôm nay | List+badge | staff\|self |
| toast.* | load / needSession / pickSession | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TK-HUB `#sc-tuan-kiem` · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/tuan-kiem`

## API / tasks (ids only)
- API-01 GET patrol/sessions (active self · patrolType=Tuần kiểm)
- API-02 GET patrol/sessions (ended day self|staff)
- API-03 GET patrol/sessions/start-options (patrolType=Tuần kiểm)
- OUT: invent tuan-kiem ctrl · ERP · mfeStdUrl · POST/PUT/findings trên hub · FilterBar · Activity · KPI check-in
- T-TK-IOS-01..04 · T-TK-AND-01..04 · T-TK-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
