# Handoff compact — dev

schemaVersion: 1
feature: bien-ban
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:52:00.000Z
taskId: task_9703644b
priorTaskId: task_09fbd5e5
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A (search list + CTA pills · **không** in-page form)
route_confirm: route_a
contentHash: sha256:bien-ban-dev-impl-20261120a
priorTlHash: sha256:bien-ban-tl-task-20261120a
priorSaHash: sha256:bien-ban-sa-sol-20261120a

## Decisions
- changeScope: new_page · dual list BB-01 · GET patrol/petitions?kind=hanh-lang · **cấm** typed CRUD / sổ 07 / invent API
- route_a: Field · PatrolHome quick `bien-ban` → `#sc-bien-ban` · back → Field · tabs=none
- CTA TD/TK + row → toast pending siblings (bien-ban-td-new / tk-new / detail enqueue · **cấm** start)
- guest → login · empty/error/retry · live-only · **cấm** fake rows
- T-BE/BFF: n/a · Step 4b SKIP · Mobile.Bff catch-all LIVE
- VERIFY: iOS xcodegen+iPhone17Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- mfeStdUrl: — (native · **cấm**)
- open questions: none · e2e queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | BB-01 |
| search | Tìm mã, tuyến, nội dung… | Text search | debounce 350ms GET |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | toast pending |
| row.code/status/kind/route/km/content | card | List card | toast detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake |
| guestLogin | Đăng nhập | Button primary | !auth |
| export / filter chips | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-BB-LIST · BB-01 · BB-07 · DES-MOB-BB-CARD · DES-MOB-BB-GUEST · `#sc-bien-ban`
- filter=search · export=none · tabs=none · entry=Field/PatrolHome
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50 · BFF proxy
- OUT: invent api/v1/bien-ban · ERP.* · POST · GET by id · journal/finding · export · GPS list
- T-BB-IOS-01..02 **done** · T-BB-AND-01..02 **done** · T-BE n/a · T-BB-QA-01 queued
- debt: child sheets create/detail toast-only until enqueue
- next: `/agent-qa-mobile` · e2e-qa-mobile only · **cấm** Dev e2e / mfeStdUrl / yarn start:std

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement/ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/implement/ios.md
- implement/android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | `/agent-qa-mobile` · e2e-qa-mobile · dual · **cấm** Dev chạy e2e |
| Review | After QA |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e ở Dev · start role khác (GAP-PKT-ROLE-01)

<!-- compact schemaVersion=1 role=dev feature=bien-ban taskId=task_9703644b -->
