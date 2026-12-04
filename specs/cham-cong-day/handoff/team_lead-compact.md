# Handoff compact — team_lead

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:45:00.000Z
taskId: task_ee3b2d4f
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:cham-cong-day-tl-task-20261120
priorSaHash: sha256:cham-cong-day-sa-sol-20261120
priorDesignHash: sha256:cham-cong-day-design-20261120

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD / ERP.* / Excel
- packKind: **list** · BY-URL `/cham-cong/day/:key` · full screen · **không** sheet
- formPattern: summary + log list · filter=none · export=none · RO
- route_a: hub 7-day row → push day · Back pop · log → cham-cong-log stub
- API: GET patrol/attendance-logs · client dayKey · Step 4b SKIP · T-BE n/a
- empty: live-only Nghỉ · fail empty+toast · **cấm** demoDays
- kit: TopBar·Text·Badge·ListRow·SectionLabel·EmptyChrome·Toast · kit_missing N/A
- assign: T-DAY-IOS-01..03 · T-DAY-AND-01..03 · T-DAY-QA-01 · T-BE n/a
- siblings: cham-cong-log · cham-cong-report (pending · **cấm** start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text | nav |
| dayBadge | Đủ công/Nghỉ/… | Badge | derived |
| rowRange | Khoảng giờ | ListRow | min/max |
| rowRoute | Tuyến · ca | ListRow | Route · «—» |
| rowCount | Số lần chấm | ListRow | count |
| sectionLogs | Các lần chấm | SectionLabel | hide empty |
| logRows | time · sub · badge | ListRow | → cham-cong-log |
| emptyDay | Không có lần chấm… | EmptyChrome | Nghỉ |

## Screens / zones (ids only)
- `#sc-attendance-day` · DES-MOB-ATT-DAY · data-feature=cham-cong-day
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html#sc-attendance-day
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html#sc-attendance-day
- peerStdUrl= — · mfeStdUrl=cấm · filter=none · export=none · demo=N/A

## API / tasks (ids only)
- API-01 GET patrol/attendance-logs (client dayKey)
- API-02 GetById = sibling only · OUT invent path · POST/PUT/DELETE · ERP.*
- T-DAY-IOS-01..03 pending · T-DAY-AND-01..03 pending · T-DAY-QA-01 pending · T-BE n/a
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA
- Gaps→Dev: NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/task/cham-cong-day.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/task/route_confirm.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
