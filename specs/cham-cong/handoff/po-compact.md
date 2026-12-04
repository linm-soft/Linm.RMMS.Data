# Handoff compact — po

schemaVersion: 1
feature: cham-cong
packKind: hub
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:05:00.000Z
taskId: task_ec53b6ab

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD / ERP.* / Excel)
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- APIs: GET+POST `patrol/attendance-logs` · DOMAIN Patrol · Step 4b N/A
- entry: Field/patrol segment Chấm công · `#sc-attendance` / DES-MOB-ATT / ATT-01
- empty: live-only `[]` / hero «—» · **cấm** demoDays
- filter: none · export: none · demo: N/A
- DoD: dual hub · GPS POST · GpsDenyModal · push report/day · kit reuse
- siblings: cham-cong-report · cham-cong-day · cham-cong-log (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | hub |
| segPatrol/segAtt | Tuần đường / Chấm công | Segment | idx 0 pop · 1 owner |
| hero | status + GPS meta | HeroCard | Chưa/Đã chấm |
| checkIn | Chấm vào | Button primary | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | tap → day |
| gpsDeny | GpsDenyModal | Modal | no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · data-feature=web-rmms-attendance
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- action: hub check-in + 7-day only · siblings không gộp

## Device AC (ids)
- AC-CC-01..15 · appear live · empty live-only · Pattern B POST · GpsDenyModal · push report/day · seg0 pop · dual parity · token · no raw alert

## API / tasks (ids only)
- GET/POST patrol/attendance-logs · GET by id (sibling only)
- OUT: invent /attendance/report|zones · ERP.* · Excel · Face-NFC · supervise
- Gaps: NAV-01 · SCR-01 · API-01 · EMPTY-01 · CTA-01
- T-*: Design dual pack next

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/data_analy-compact.md
