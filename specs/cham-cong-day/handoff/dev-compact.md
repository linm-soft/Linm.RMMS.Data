# Handoff compact — dev

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:20:00.000Z
taskId: task_a2234462
autoApprove: ON
e2eQa: ON (queued QA — cấm e2e ở role này)
contentHash: sha256:cham-cong-day-dev-20261120
priorTlHash: sha256:cham-cong-day-tl-task-20261120
priorSaHash: sha256:cham-cong-day-sa-sol-20261120
priorDesignHash: sha256:cham-cong-day-design-20261120

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD / ERP.* / Excel
- packKind: **list** · full screen `#sc-attendance-day` · **không** sheet
- dual: `/agent-dev-ios` + `/agent-dev-android` · `/dev-ui-review` PASS
- API: GET patrol/attendance-logs · client dayKey · Step 4b **SKIP** · T-BE n/a · BFF catch-all
- mfeStdUrl: **cấm** / — · App→Mobile.Bff only
- empty: live-only Nghỉ · fail empty+toast · **cấm** demoDays / fake UUID nav
- tap log → push cham-cong-log + live Id (sibling pack separate)
- VERIFY: iOS xcodegen+iPhone17Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- open questions: none

## Inventory (slim)
| id | controlHint | ios | and |
|----|-------------|-----|-----|
| navBack | BackButton | LinmTopBar chevron+text | LinmTopBar icon |
| title | TopBar | Chi tiết ngày công | same |
| dayHero | Text | 28 bold | 24 bold |
| dayBadge | Badge | LinmBadge | LinmBadge |
| rowRange/Route/Count | ListRow | LinmListRow | LinmListRow |
| sectionLogs | SectionLabel | hide empty | hide empty |
| logRows | ListRow | → AttendanceLog | → attendance-log |
| emptyDay | EmptyChrome | EmptyChromeView | EmptyChrome |

## Screens / zones (ids only)
- `#sc-attendance-day` · DES-MOB-ATT-DAY · data-feature=cham-cong-day
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html#sc-attendance-day
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html#sc-attendance-day
- peerStdUrl= — · mfeStdUrl=cấm · filter=none · export=none · demo=N/A

## API / tasks (ids only)
- API-01 GET patrol/attendance-logs (client dayKey) — wired
- OUT: invent path · POST/PUT/DELETE · ERP.* · Excel · GetById primary · mfeStdUrl
- T-DAY-IOS-01..03 **done** · T-DAY-AND-01..03 **done** · T-DAY-QA-01 pending · T-BE n/a
- next: `/agent-qa*` (e2eQa queued) · **cấm** mfeStdUrl / yarn start:std
- Gaps closed: NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01

## Debt
- Sibling cham-cong-log / cham-cong-report packs pending (nav only)
- CTX cham-cong-day.md MISSING → peer attendance-day.md

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
