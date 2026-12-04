# Handoff compact — sa

schemaVersion: 1
feature: van-de-detail
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:25:00.000Z
taskId: task_3b88c331
slash: /agent-sa-mobile
mode: solution
changeScope: new_page
solution_confirm: approve
autoApprove: ON
e2eQa: ON
be_repo_confirm: rmms
contentHash: sha256:van-de-detail-sa-sol-20261120
bffContentHash: sha256:van-de-detail-bff-20261120
priorDesignHash: sha256:van-de-detail-control-hint-20261120

## Decisions
- Sheet `#INC-D`/`DES-MOB-INC-DETAIL` BY-URL `/van-de/:id` · GET by id · close + peer CTAs · **cấm** invent `api/v1/van-de*` / VanDeDetailController / ERP.* / mfeStdUrl
- Domain reuse: Incident GetById + Close · File object optional photos · **cấm** overwrite incident-detail
- BFF: MobileApiProxyController · prefix `mobile-bff/api/v1` · app `{BffBase}/…`
- **GAP-MOB-VDD-DUAL-01 CLOSED** (Design) · **ROLE-01 / GPS-01 → Dev** (roleCaps · no fake coords)
- Close: POST `CloseIncidentRequest.Note` opt · offline queue · disable when closed/completed
- Peer CTAs nav-only: van-de-trao-doi · uoc-luong · cong-viec · **cấm** POST assign trên detail
- GPS: bind DTO HasGps/Lat/Lng only · map-focus `van-de?view=map&focus=` · **cấm** invent
- Step 4b **N/A** · photos RO · Dual same contract
- solution_confirm: **approve** · next: **team-lead** (`/agent-team-lead-mobile`) · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết sự cố | LargeTitle | INC-D owns chrome |
| code / status | Mã · TT | Text / Badge | GET |
| rows.* | loại/tuyến/Km/mức/GPS/… | ListRow | GET IncidentDto |
| photos | Ảnh | Gallery RO | mediaIds · pins · File opt |
| btnChat | Trao đổi | PeerButton | → van-de-trao-doi |
| btnEstimate | Ước lượng | PeerButton | → uoc-luong |
| btnAssign | Giao việc xử lý | PeerButton | roleCaps → cong-viec |
| closeNote / btnClose | Ghi chú / Đóng | Textarea / Primary | POST close · offline |
| export/PUT/DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- `#INC-D` · `DES-MOB-INC-DETAIL` · `#hero` · `#rows` · `#detail.photos` · `#entry.chatIcon` · `#peer.estimate` · `#assignCta` · `#close.note` · `#detail.close` · `#loadError` · `#empty404`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/android/index.html`
- peerStdUrl: N/A · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET incident/incidents/{id}
- POST incident/incidents/{id}/close (Note opt)
- optional GET files/{id}/object
- OUT: invent van-de* · ERP.* · assign POST · PUT/DELETE · Excel/export · mfeStdUrl · Step 4b
- T-VDD-IOS-01..03 · T-VDD-AND-01..03 · T-VDD-QA-01 · T-BE n/a
- next: /agent-team-lead-mobile · Dev dual · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/STATUS.md
