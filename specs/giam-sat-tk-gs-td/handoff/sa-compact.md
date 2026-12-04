# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:50:29.000Z
taskId: task_bca9a5e4
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:giam-sat-tk-gs-td-solution-20261120
contentHashPrior: sha256:giam-sat-tk-gs-td-design-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournalPage · `/giam-sat/tk-gs-td`)
- formPattern: RO bulk + sign sheet · type Tuần đường · pageSize 500 · ≤3 pages · sort=asc · scope supervise-road · chat↔card · group · summary · **không** map · **không** POST check-in mới
- mfe/be: native · BFF proxy `mobile-bff/api/v1` · Patrol · **cấm** ERP.* / invent slug / mfeStdUrl
- KEEP: GET `patrol/check-ins?patrolType=Tuần đường`
- ADD (GAP-MOB-GSTJ-SIGN-01 confirmed): POST `patrol/check-ins/receiver-sign` · POST `…/clear` · Receiver* on entity+DTO+GET map · migration yes · Step 4b REQUIRED Dev/BE (**cấm** SA chạy)
- body SSOT: `{ note, signImage, ids, from, to, grouped }` · clear `{ ids }` ADMIN
- peers: giam-sat-tuan-duong · giam-sat · giam-sat-tuan-kiem · nhat-ky (cite) · giam-sat-tk-gs-td-detail (pending_confirm)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | SUP-JRN-02 from/to |
| viewChat/viewCard | Dòng thời gian/Danh sách | Segment | ≠ map |
| groupPerson | Group theo nhân sự | Checkbox | client |
| summary* | Tổng | SummaryCell | + group |
| rowChat/rowCard | Điểm tuần | Thread/Card | §B |
| reviewBtn/signSheet | Nhận xét/ký | Button+Sheet | receiver-sign |
| empty/error/retry/cap | — | Empty/Error/Text | live |
| export/map | — | — | none |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## Screens / zones (ids only)
- SUP-JRN-01…09 · DES-MOB-JRN · FILTER · SIGN
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td`
- peerStdUrl= — · demo=N/A · filter=sheet · export=none · map=none

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&from&to&group&page&pageSize=500&sort=asc
- POST patrol/check-ins/receiver-sign · POST …/clear (**ADD** BE)
- OUT: invent · ERP.* · export · map · POST check-in · journal-lines · omit type · pageSize 20
- tasks hint: T-GSTJ-BE-SIGN · T-GSTJ-IOS-LIST · T-GSTJ-AND-LIST · T-GSTJ-FILTER · T-GSTJ-SIGN-UI · T-GSTJ-NAV · T-GSTJ-QA
- next: /agent-team-lead-mobile · Dev iOS+Android (+ BE Step 4b)

## UNCLEAR
- (none blocking) · GAP-MOB-GSTJ-SIGN-01 → documented ADD · Dev/BE owns Step 4b

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | expand T-GSTJ-* · cite detail · BE-SIGN before/with native sign UI |
| Dev BE | Step 4b receiver-sign + migration Receiver* |
| Dev iOS/Android | dual journal · §B · pageSize 500 · sign sheet |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration ở SA · Write MFE/native · e2e · start role khác · map · mfeStdUrl

<!-- compact schemaVersion=1 role=sa feature=giam-sat-tk-gs-td taskId=task_bca9a5e4 -->
