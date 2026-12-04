# Handoff compact — po

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:50:00.000Z
taskId: task_a05ec656

## Decisions
- changeScope: new_page (hub · InspectHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · **không** POST trên hub · mo-dot/ket-ca = siblings)
- mfe / be: BY-URL `/tuan-kiem` → InspectHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent TuanKiemController · **cấm** mfeStdUrl
- CTA/nav: mo-dot · detail · nhom · viec · so · so-line · ket-ca (tam-dung) · diem-tuan · tan-suat
- peer: cite tuan-duong · **cấm** overwrite · **≠** cuc/hoat-dong tuan-kiem Activity
- GAP-TK-CTX-05: native **ẩn** check-in KPI · empty=`—` · live DTO only
- DoD: live GET sessions+start-options · toast on fail · needSession/pickSession · 1 action=1 feature
- open questions: none · autoApprove ON · e2eQa queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần kiểm | LargeTitle | LOOKUP |
| hero.* | Ca đang kiểm / idle | Hero | live DTO · cấm sample |
| btnOpenInspect | Mở ca / Thêm ca | PrimaryButton | → tuan-kiem-mo-dot |
| assigned.* | Tuyến giao | ListRow | start-options |
| work.* | Việc tuần kiểm ×6 | Tile | nhom/so/tan-suat/ket-ca |
| active.* | Đợt đang kiểm | CardList | → detail · ẩn checkInCount |
| ended.* | Đã kết thúc hôm nay | List+badge | staff\|self |
| toast.* | load / needSession | Toast | cấm alert |

## Screens / zones (ids only)
- TK-00 · #sc-tuan-kiem · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tuan-kiem` · alias `/field/tuan-kiem`
- Device AC: iOS sim 6.9" + Android emulator · dual §B · ẩn check-in KPI

## API / tasks (ids only)
- GET patrol/sessions (active self · ended day self|staff · patrolType=Tuần kiểm) · GET patrol/sessions/start-options
- OUT: invent tuan-kiem ctrl · ERP · mfeStdUrl · POST/PUT/findings trên hub · gộp Activity · mock hero
- sibling enqueue: mo-dot/detail/nhom/viec/so/so-line/ket-ca/diem-tuan/tan-suat=pending_confirm
- T-*: (TL next) · Step 4b N/A · e2e = QA only
- analyHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8

## real-data
- §A/B: yes · §D map: none · §E: active/idle/needSession/pickSession

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-bff-endpoints.md
- prior-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
