# Handoff compact — team_lead

schemaVersion: 1
feature: van-de-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T18:25:00.000Z
taskId: task_f3de96e2
slash: /agent-tl-mobile
changeScope: new_page
route_confirm: route_a
autoApprove: ON
e2eQa: ON
be_repo_confirm: rmms
contentHash: sha256:van-de-detail-tl-20261120
priorSaHash: sha256:van-de-detail-sa-sol-20261120

## Decisions
- Sheet `#INC-D`/`DES-MOB-INC-DETAIL` BY-URL `/van-de/:id` · GET by id · close + peer CTAs · **cấm** invent `api/v1/van-de*` / VanDeDetailController / ERP.* / mfeStdUrl / bottom-sheet
- Tasks: **T-IOS-VDD** · **T-AND-VDD** pending · **T-BE/T-BFF/T-KIT n/a** · T-QA-VDD queued
- route_a: van-de card → `/van-de/:id` · back van-de · tabs none · incident tab active
- Peer CTAs nav-only: van-de-trao-doi · uoc-luong · cong-viec · **cấm** assign POST
- GAP-MOB-VDD-DUAL-01 **CLOSED** · ROLE-01 / GPS-01 → Dev
- Step 4b **N/A** · dual same contract · **≠** overwrite incident-detail
- next: **dev** (`/agent-dev-ios` → `/agent-dev-android`) · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết sự cố | LargeTitle | INC-D owns chrome |
| code / status | Mã · TT | Text / Badge | GET |
| rows.* | loại/tuyến/Km/mức/GPS/… | ListRow | GET IncidentDto |
| photos | Ảnh | Gallery RO | mediaIds · File opt |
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
- T-IOS-VDD · T-AND-VDD · T-QA-VDD · T-BE n/a
- next: /agent-dev-ios · /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/task/van-de-detail.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/STATUS.md
