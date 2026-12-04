# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:40:00.000Z
taskId: task_7f8e847f
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
autoApprove: ON
route_confirm: route_a

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- Pattern: phone search PH-02 · cards · pager pageSize=20 · **cấm** Kind B / export / FAB
- mfe / be: native · GET `asset/road-assets` · Mobile.Bff RoadAssetsMobileController · DOMAIN Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a** · Step 4b **SKIP**
- route_a: hub `cuc-tai-san` assetSearch → push `#sc-cuc-tai-san-tra-cuu` · Back hub · twin share
- live: screen **MISSING** dual · repo GET live · reuse `AssetRepository` · **cấm** gộp `#sc-asset-list`
- siblings pending_confirm: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu
- next: /agent-dev-ios → /agent-dev-android · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP ≥16 |
| search/searchBtn | Tìm mã / loại / tuyến | SearchText/Button | GET search · cấm Kind B |
| items[].code/name/type/route | … | Text/Chip | assetTypeLabel · shownRouteName |
| pager | Trang | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=cuc-tai-san-tra-cuu
- reviewUrlIos/Android: prototype dual (design-compact)
- peerStdUrl: — · Grid/Report: N/A

## API / tasks (ids only)
- FormMode↔API: List RO → API-01 GET `asset/road-assets` (?search&page&pageSize=20)
- T-IOS-ASSET-SEARCH-LIST: pending · `/agent-dev-ios`
- T-AND-ASSET-SEARCH-LIST: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-ASSET-SEARCH-LIST: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/task/cuc-tai-san-tra-cuu.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=cuc-tai-san-tra-cuu taskId=task_7f8e847f -->
