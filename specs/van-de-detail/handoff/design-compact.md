# Handoff compact — design

schemaVersion: 1
feature: van-de-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:20:00.000Z
taskId: task_31b5fa63
slash: /agent-design-mobile
changeScope: new_page
formPattern: IncidentDetail read sheet · `#INC-D` · DES-MOB-INC-DETAIL
real_view_parity: v1
peerStdUrl: N/A

## Decisions
- packKind=`sheet` → full screen `#INC-D`/`DES-MOB-INC-DETAIL` · **cấm** bottom-sheet
- Title «Chi tiết sự cố» · back → van-de · tab incident active
- **≠** overwrite incident-detail · photos RO · peer CTAs nav-only
- Proto query: `?fail=1` · `?closed=1` · `?nogps=1` · `?nocaps=1` · `?404=1`
- kit_missing: none
- design_confirm: **approve** (autoApprove ON)
- hash skip: contentHash sha256:van-de-detail-control-hint-20261120 · **no rescan** (`GAP-DES-DEMO-RESCAN-01`)
- GAP-MOB-VDD-DUAL-01 **closed** · ROLE/GPS → Dev
- next: **sa** (`/agent-sa-mobile`) · e2e queued QA
- UNCLEAR: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết sự cố | LargeTitle | INC-D owns chrome |
| code / status | Mã · TT | Text / Badge | GET |
| rows.* | loại/tuyến/Km/mức/GPS/… | ListRow | GET IncidentDto |
| photos | Ảnh | Gallery RO | mediaIds · pins |
| btnChat | Trao đổi | PeerButton | → van-de-trao-doi |
| btnEstimate | Ước lượng | PeerButton | → uoc-luong |
| btnAssign | Giao việc xử lý | PeerButton | roleCaps → cong-viec |
| closeNote / btnClose | Ghi chú / Đóng | Textarea / Primary | POST close |
| export/PUT/DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- `#INC-D` · `DES-MOB-INC-DETAIL` · `#hero` · `#rows` · `#detail.photos` · `#entry.chatIcon` · `#peer.estimate` · `#assignCta` · `#close.note` · `#detail.close` · `#loadError` · `#empty404`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/android/index.html`
- peerStdUrl: N/A · real_view_parity: v1 · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET incident/incidents/{id}
- POST incident/incidents/{id}/close (Note opt)
- optional GET files/{id}/object
- OUT: invent api/v1/van-de* · assign POST · PUT/DELETE · Excel/export · list/create/checklist/chat forms
- T-*: (TL next)
- GAP-MOB-VDD-ROLE-01 / GPS-01 → Dev · DUAL-01 closed

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-detail-real-data.md
- po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/po/requirement.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/STATUS.md
