# Handoff compact — sa

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:15:00.000Z
taskId: task_74761f97
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
solution_confirm: approve
autoApprove: ON

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- domain: Maintenance · WorkOrdersController · **cấm ERP.***
- mfe / be: native · Mobile.Bff proxy `mobile-bff/api/v1` · GET `maintenance/work-orders` · **cấm** invent / mfeStdUrl
- FormMode↔API: List RO → API-01 GET `maintenance/work-orders` (?search&page&pageSize=20)
- entity / migration / Step 4b: **none** / **N/A** (reuse live)
- TZ: list_only (`dueAt` ICT) · XCO: get_only · SHARE: tenant_keep
- Offline: error+retry · GPS/Camera: n/a · Store: no new claim · **cấm** localhost
- **cấm** workType= · GET `{id}` / CRUD / progress trên list · parent JSON
- siblings pending_confirm: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin
- next: /agent-tl-mobile · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP |
| search | Tìm… | SearchText | GET search |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | … | Text/Chip/DateText | GET · progress display-only |
| pager | Trang | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- reviewUrlIos/Android: prototype dual (paths in design-compact)
- peerStdUrl: — (native) · Grid/Report: N/A

## API / tasks (ids only)
- FormMode↔API: List RO → API-01 GET `maintenance/work-orders`
- T-*: (team_lead) · T-BE n/a · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
