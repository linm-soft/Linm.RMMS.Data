# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:55:00.000Z
taskId: task_2c8ea9c0
contentHash: sha256:road-assets-id+mobile-bff-getbyid+tl-sheet-ro-20261119
priorContentHash: sha256:road-assets-id+mobile-bff-getbyid+sa-sheet-ro
autoApprove: ON
route_confirm: route_a
e2eQa: ON

## Decisions
- changeScope: new_page · formPattern: N/A (sheet RO hide-null)
- Pattern: PH-10 · LinmDetailField · pinMap → `/gis?focus={id}` · **cấm** CRUD / export / embed map
- mfe / be: native · GET `asset/road-assets/{id}` · BFF RoadAssetsMobileController.GetById · DOMAIN Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-KIT: **n/a** · T-BFF: **reuse** · Step 4b **SKIP**
- route_a: list `#sc-cuc-tai-san-tra-cuu` row → push detail + Id (thay toast) · Back list · twin share
- live: detail screen **MISSING** dual · list toast stub live · reuse `AssetRepository.fetchById` / FetchRoadAssetByIdUseCase · **cấm** gộp `#sc-asset-detail`
- siblings pending_confirm: hoat-dong-tai-san-tra-cuu-detail · ban-do/gis pin
- next: /agent-dev-ios → /agent-dev-android · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tài sản / Tra cứu tài sản | Text / BackButton | LinmTopBar |
| code/name/type/route | Mã/Tên/Loại/Tuyến | DetailField RO | hide-null · name hide =code |
| km/status/gps/updated | KM/Trạng thái/Định vị/Cập nhật | DetailField RO | derived + LOOKUP |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords · gis |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-DETAIL `#sc-cuc-tai-san-tra-cuu-detail` · PH-10 · data-testid=cuc-tai-san-tra-cuu-detail
- zones: NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none
- reviewUrlIos/Android: prototype dual (design-compact)
- peerStdUrl: — · Grid/Report: N/A

## API / tasks (ids only)
- FormMode↔API: View RO → GET `asset/road-assets/{id}` · pinMap local nav
- T-IOS-ASSET-SEARCH-LIST-WIRE + T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL: pending · `/agent-dev-ios`
- T-AND-ASSET-SEARCH-LIST-WIRE + T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL: pending · `/agent-dev-android`
- T-BE / T-KIT: n/a · T-BFF: reuse
- T-QA-CUC-TAI-SAN-TRA-CUU-DETAIL: pending · `/agent-qa-mobile`
- deps: T-IOS-WIRE → T-IOS-DETAIL → T-AND-WIRE → T-AND-DETAIL → T-QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/task/cuc-tai-san-tra-cuu-detail.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=cuc-tai-san-tra-cuu-detail taskId=task_2c8ea9c0 -->
