# Handoff compact — dev

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:15:00.000Z
taskId: task_81bcab29
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
autoApprove: ON
route_confirm: route_a

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- Dual ship: `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · **cấm** gộp MntList / Kind B / FAB / export
- API: GET `maintenance/work-orders` (?search&page&pageSize=20) · Mobile.Bff proxy · DOMAIN Maintenance · **cấm ERP.*** · **cấm** mfeStdUrl
- DELTA: repo `search` + `WorkOrderPage.totalCount` + DTO `progressPercent` · MntList reuse execute() pageSize=50
- Step 4b / T-BE / T-BFF: **N/A** (reuse live)
- Entry: deep link `/cuc/ke-hoach/thong-tin` + `openCucKeHoachThongTin` / nav route · hub planInfo pending
- Row → sibling detail toast stub · twin share pending_confirm
- Verify: iOS xcodegen+iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- next: `/agent-qa-mobile` · e2e queued · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP planInfo.title |
| search/searchBtn | Tìm… | SearchText/Button | GET search · page=1 |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | … | Text/Chip/DateText | progress display-only |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub / pop |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- mfeStdUrl: — (native)
- reviewUrlIos/Android: prototype dual (design-compact)

## API / tasks (ids only)
- FormMode↔API: List RO → API-01 GET `maintenance/work-orders`
- T-IOS-PLAN-INFO-LIST: **done** · implement/ios.md
- T-AND-PLAN-INFO-LIST: **done** · implement/android.md
- T-BE / T-BFF / T-KIT: n/a
- T-QA-PLAN-INFO-LIST: pending · `/agent-qa-mobile`

## Debt
- hub `cuc-ke-hoach` planInfo wire · detail sibling · twin confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
