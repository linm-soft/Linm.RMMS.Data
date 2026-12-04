# Handoff compact — design

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:55:00.000Z
taskId: task_a10f0837
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
analyHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
hashSkip: yes

## Decisions
- changeScope: new_page (hub · InspectHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · **không** POST trên hub · mo-dot/ket-ca = siblings)
- kit_missing_confirm: N/A · reuse hub kit dual (cite tuan-duong)
- mfe / be: native_dual · BFF patrol proxy · **cấm** ERP.* · invent TuanKiemController · mfeStdUrl
- peer: cite tuan-duong · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- GAP-TK-CTX-05: native **ẩn** check-in KPI · empty=`—` · live DTO only
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần kiểm | LargeTitle | LOOKUP |
| inspect-hero | Ca / idle / multi | Hero | live · ẩn checkInCount |
| btn-open-inspect | Mở ca / Thêm ca | PrimaryButton | → tuan-kiem-mo-dot |
| inspect-assigned-routes | Tuyến giao | ListRow | start-options |
| inspect-work | Việc ×6 | QuickGrid | nhom/so/tan-suat/ket-ca |
| inspect-active | Đợt đang kiểm | CardList | → detail |
| inspect-ended | Đã kết thúc hôm nay | List+badge | staff\|self |
| toast.* | load / needSession / pickSession | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TK-HUB `#sc-tuan-kiem` · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/tuan-kiem`

## API / tasks (ids only)
- GET patrol/sessions (active self · ended day self|staff · patrolType=Tuần kiểm) · GET patrol/sessions/start-options
- OUT: invent tuan-kiem ctrl · ERP · mfeStdUrl · POST/PUT trên hub · FilterBar · gộp Activity · mock hero · KPI check-in
- Gaps: GAP-MOB-TK-HUB-01..05 PASS design · Step 4b N/A
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-kiem-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
