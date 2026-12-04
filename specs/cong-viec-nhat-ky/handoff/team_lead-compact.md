# Handoff compact — team_lead

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:45:00.000Z
taskId: task_90b1845b
slash: /agent-tl-mobile
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: path
android_repo_confirm: path
contentHash: sha256:cong-viec-nhat-ky-tl-task-20261120a
contentHashPrior: sha256:cong-viec-nhat-ky-sa-list-20261120a

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly timeline · FormMode=view · write none)
- packKind: **list** (≠ overwrite peer mnt-log sheet)
- thisAction: Nhật ký RO only · GET `{id}` · derive timeline P1 · entry act.log done · back → cong-viec
- route_a: `/cong-viec/nhat-ky?id=` · `#sc-cv-nhat-ky` · DES-MOB-CVNK · **cấm** mfeStdUrl
- T-BE-API/MIG/BFF n/a · T-BE-CVNK-HIST **defer** · Step 4b SKIP · live-only · **cấm** mock
- kit: implement in T-*-CVNK · **không** T-KIT-*
- open: none blocking · HIST DEFER · CMT sibling OUT
- chain: không (roleOnly=team_lead · GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle/TopBar | DES-MOB-CVNK |
| woHeader.* | code/title/status/route/type | Card RO | GET {id} |
| timeline.* | mốc xử lý | TimelineList | derive P1 · newest-first |
| empty/retry/back | Chưa có nhật ký | Empty + ghost | missing/fail |
| roHint | Nhật ký chỉ xem… | Caption | LOOKUP |
| export/CRUD/POST/logs | — | OUT | cấm invent |

## Screens / zones (ids only)
- `#sc-cv-nhat-ky` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view
- `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint` · `#toast` · `#loading`
- entry: cong-viec act.log (done) · back → cong-viec · peerStdUrl=—
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/android/index.html
- filter=none · export=none · toolbar=none

## Tasks (ids)
- T-IOS-CVNK-01..04 · T-AND-CVNK-01..04 · T-CVNK-QA-01
- T-BE-API / T-BE-MIG / T-BFF = n/a · T-BE-CVNK-HIST = defer · T-KIT-CVNK = n/a
- full: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/task/cong-viec-nhat-ky.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/task/route_confirm.md

## API (ids only)
- API-01 GET maintenance/work-orders/{id} (primary)
- API-02 GET maintenance/work-orders/init-data (opt)
- FormMode↔API: view→GET {id} · write none · timeline=client derive
- OUT: …/logs · progress POST · comments · invent API · export · ERP.*

## VERIFY
- task/ + route_confirm + compact + STATUS PASS · roleOnly team_lead
- cấm yarn build/e2e/start:std · cấm Step 4b · cấm implement native
- next: /agent-dev-ios → /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/task/cong-viec-nhat-ky.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
