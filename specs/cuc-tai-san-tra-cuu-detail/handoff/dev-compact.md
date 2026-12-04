# Handoff compact — dev

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T06:10:00.000Z
taskId: task_6eb72809
contentHash: sha256:road-assets-id+mobile-bff-getbyid+dual-ph10-20261119
priorContentHash: sha256:road-assets-id+mobile-bff-getbyid+tl-sheet-ro-20261119
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page · formPattern: N/A (sheet RO hide-null)
- Pattern: PH-10 · dual native · **cấm** gộp `#sc-asset-detail` / CRUD / export / embed map / mfeStdUrl / ERP.*
- mfe / be: native · GET `asset/road-assets/{id}` · BFF RoadAssetsMobileController.GetById reuse · Step 4b **SKIP** · T-BE/T-KIT n/a
- route_a: list row → push detail + Id · Back list · twin share · deep link `/{id}`
- pinMap: → GIS/`ban-do/{id}` when coords + allowsClipMap · else disabled
- AssetDetail entity enriched (name/route/km/status) · updatedAt wire omit → hide
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tài sản / Tra cứu tài sản | Text / BackButton | LinmTopBar |
| code/name/type/route | Mã/Tên/Loại/Tuyến | DetailField RO | hide-null · name hide =code |
| km/status/gps/updated | KM/Trạng thái/Định vị/Cập nhật | DetailField RO | updated hide (no wire) |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tai-san-tra-cuu-detail` · DES-MOB-ASSET-SEARCH-DETAIL · PH-10 · data-testid=cuc-tai-san-tra-cuu-detail
- zones: NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: View RO → GET `asset/road-assets/{id}` · pinMap local nav
- T-IOS/AND DETAIL + LIST-WIRE: **done** · build PASS dual + BFF
- T-BE / T-KIT: n/a · T-BFF: reuse
- T-QA-CUC-TAI-SAN-TRA-CUU-DETAIL: pending · `/agent-qa-mobile`
- debt: none compile · updatedAt field deferred until wire

## Builds
- iOS: xcodegen + xcodebuild iPhone 17 Pro · **PASS**
- Android: assembleDebug · **PASS**
- BFF: dotnet build · **PASS**

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=cuc-tai-san-tra-cuu-detail taskId=task_6eb72809 -->
