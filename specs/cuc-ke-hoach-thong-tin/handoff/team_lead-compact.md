# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:30:00.000Z
taskId: task_be4c210d
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
autoApprove: ON
route_confirm: route_a

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- Pattern: phone search PH-02 · cards · pager pageSize=20 · **cấm** Kind B / export / FAB
- mfe / be: native · GET `maintenance/work-orders` · Mobile.Bff · DOMAIN Maintenance · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a** · Step 4b **SKIP**
- route_a: hub `cuc-ke-hoach` planInfo → push `#sc-cuc-ke-hoach-thong-tin` · Back hub · twin share
- live: screen **MISSING** dual · repo GET live · **DELTA** `search` + pageSize=20 · **cấm** gộp MntList
- siblings pending_confirm: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin
- next: /agent-dev-ios → /agent-dev-android · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP ≥16 |
| search/searchBtn | Tìm… | SearchText/Button | GET search · cấm workType= |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | … | Text/Chip/DateText | progress display-only |
| pager | Trang | Pagination | pageSize=20 |
| empty/error/retry · navBack | … | EmptyChrome/Button | → hub |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- reviewUrlIos/Android: prototype dual (design-compact)
- peerStdUrl: — · Grid/Report: N/A

## API / tasks (ids only)
- FormMode↔API: List RO → API-01 GET `maintenance/work-orders` (?search&page&pageSize=20)
- T-IOS-PLAN-INFO-LIST: pending · `/agent-dev-ios`
- T-AND-PLAN-INFO-LIST: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-PLAN-INFO-LIST: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/task/cuc-ke-hoach-thong-tin.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
