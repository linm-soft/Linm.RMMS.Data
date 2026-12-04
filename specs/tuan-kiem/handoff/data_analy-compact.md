# Handoff compact — data_analy

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T22:47:35.000Z
taskId: task_5505f9ea

## Decisions
- changeScope: new_page (hub · InspectHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · **không** POST trên hub · mo-dot/ket-ca = siblings)
- mfe / be: BY-URL `/tuan-kiem` → InspectHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent TuanKiemController
- CTA/nav: mo-dot · detail · nhom · viec · so · so-line · ket-ca (tam-dung) · diem-tuan · tan-suat
- peer: cite tuan-duong · **cấm** overwrite · **≠** cuc/hoat-dong tuan-kiem Activity
- GAP-TK-CTX-05: native **ẩn** check-in KPI (web còn meta)
- open questions: none blocking · GAP-MOB-TK-HUB-01..05 in control-hint

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần kiểm | LargeTitle | LOOKUP |
| hero.* | Ca đang kiểm / idle | Hero | live DTO · cấm sample |
| btnOpenInspect | Mở ca / Thêm ca | PrimaryButton | → tuan-kiem-mo-dot |
| assigned.* | Tuyến giao | ListRow | start-options |
| work.* | Việc tuần kiểm ×6 | Tile | nhom/so/tan-suat/ket-ca |
| active.* | Đợt đang kiểm | CardList | → detail |
| ended.* | Đã kết thúc hôm nay | List+badge | staff\|self |
| toast.* | load / needSession | Toast | cấm alert |

## Screens / zones (ids only)
- TK-00 · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended · `#sc-tuan-kiem`
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tuan-kiem` · alias `/field/tuan-kiem`

## API / tasks (ids only)
- GET patrol/sessions (active self · ended day self|staff · patrolType=Tuần kiểm) · GET patrol/sessions/start-options
- OUT: invent tuan-kiem ctrl · ERP · mfeStdUrl · POST/PUT/findings trên hub · gộp Activity
- sibling enqueue: mo-dot/detail/nhom/viec/so/so-line/ket-ca/diem-tuan/tan-suat=pending_confirm
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: active/idle/needSession/pickSession

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tuan-kiem.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
