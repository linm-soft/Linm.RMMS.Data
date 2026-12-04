# Handoff compact — dev

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:50:00.000Z
taskId: task_8a8fb3b0
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
autoApprove: ON
route_confirm: route_a

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- Dual ship: `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · **cấm** gộp AssetList / Kind B / FAB / export
- API: GET `asset/road-assets` (?search&page&pageSize=20) · Mobile.Bff RoadAssetsMobileController · DOMAIN Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- DELTA: `AssetListPage` + `fetchListPage` / `executePaged` · AssetList reuse execute() pageSize=50
- Step 4b / T-BE / T-BFF: **N/A** (reuse live)
- Entry: deep link `/cuc/tai-san/tra-cuu` (+ twin share) · hub assetSearch pending
- Row → sibling detail toast stub · twin share pending_confirm
- Verify: iOS xcodegen+iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- next: `/agent-qa-mobile` · e2e queued · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP assetSearch.title |
| search/searchBtn | Tìm mã / loại / tuyến | SearchText/Button | GET search · page=1 |
| items[].code/name/type/route | … | Text/Chip | typeLabel · shownRouteName |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub / pop |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=cuc-tai-san-tra-cuu
- mfeStdUrl: — (native)
- reviewUrlIos/Android: prototype dual (design-compact)

## API / tasks (ids only)
- FormMode↔API: List RO → API-01 GET `asset/road-assets`
- T-IOS-ASSET-SEARCH-LIST: **done** · implement/ios.md
- T-AND-ASSET-SEARCH-LIST: **done** · implement/android.md
- T-BE / T-BFF / T-KIT: n/a
- T-QA-ASSET-SEARCH-LIST: pending · `/agent-qa-mobile`

## Debt
- hub `cuc-tai-san` assetSearch wire · detail sibling · twin confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=cuc-tai-san-tra-cuu taskId=task_8a8fb3b0 -->
