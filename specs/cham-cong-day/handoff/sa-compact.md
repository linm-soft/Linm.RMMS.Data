# Handoff compact — sa

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:30:00.000Z
taskId: task_387e8060
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:cham-cong-day-sa-sol-20261120
bffContentHash: sha256:patrol-attendance-logs-list-day-filter
priorDesignHash: sha256:cham-cong-day-design-20261120

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD / ERP.* / Excel
- formPattern: summary + log list · filter=none · export=none · RO
- domain: Patrol · reuse `patrol/attendance-logs` · BFF catch-all · Step 4b SKIP
- thisAction: day detail only · GET + client dayKey · GetById sibling nav only
- mfe / be: native · **cấm** mfeStdUrl · App→Mobile.Bff only · **cấm** invent attendance-day path
- empty: live-only Nghỉ · fail empty+toast · **cấm** demoDays
- offline: GET fail → empty+toast · **cấm** invent queue
- GPS: N/A this screen · Lat/Lng không bind P1
- gates: TZ display-local · XCO forward-only · SHARE n/a
- siblings: cham-cong-log · cham-cong-report (pending · cấm start)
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
- API-02 GET patrol/attendance-logs/{id} (sibling nav only)
- OUT: invent attendance-day · POST/PUT/DELETE · ERP.* · Excel · GetById primary · mfeStdUrl
- T-DAY-IOS-01..03 · T-DAY-AND-01..03 · T-DAY-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
