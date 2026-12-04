# Handoff compact — dev

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:15:00.000Z
taskId: task_0a5431ba
slash: /agent-dev-ios + /agent-dev-android
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e ở Dev)
contentHash: sha256:cong-viec-nhat-ky-dev-20261120a
contentHashPrior: sha256:cong-viec-nhat-ky-tl-task-20261120a

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly · FormMode=view · write none)
- packKind: **list** (≠ overwrite peer mnt-log)
- mfe / be: native · BFF GET `maintenance/work-orders/{id}` · timeline client derive · Step 4b **N/A** · **cấm** invent `…/logs` / ERP.* / mfeStdUrl
- route_a: `/cong-viec/nhat-ky?id=` · `#sc-cv-nhat-ky` · entry act.log done · back → cong-viec
- kit: implement in T-*-CVNK · peer cite MntLog timeline chrome
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- chain: không (roleOnly=dev · GAP-PKT-ROLE-01) · next QA queued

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
- `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint` · `#toast` · `#loading` · `#btn-retry` · `#btn-back`
- entry: cong-viec act.log (done) · back → cong-viec · peerStdUrl=—
- mfeStdUrl: — (native · **cấm**)

## API (ids only)
- API-01 GET maintenance/work-orders/{id} (primary)
- API-02 GET maintenance/work-orders/init-data (opt · not blocking)
- FormMode↔API: view→GET {id} · write none · timeline=client derive
- OUT: …/logs · progress POST · comments · invent API · export · ERP.*

## Debt / defer
- T-BE-CVNK-HIST defer (history API)
- init-data labels opt (P1 không block)
- CMT-01 sibling cong-viec-trao-doi OUT

## VERIFY
- implement/ios.md · implement/android.md · compact · STATUS PASS
- iOS LinmRmms / iPhone 17 Pro PASS · Android :app:assembleDebug PASS · BFF PASS
- next: /agent-qa-mobile · e2eQa ON · **cấm** mfeStdUrl / start:std

## UNCLEAR
- none

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
