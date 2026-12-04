# Handoff compact — team_lead

schemaVersion: 1
feature: bien-ban
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:40:00.000Z
taskId: task_09fbd5e5
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:bien-ban-tl-task-20261120a
priorSaHash: sha256:bien-ban-sa-sol-20261120a
priorDesignHash: sha256:bien-ban-design-list-20261120a

## Decisions
- changeScope: new_page (native dual list cards · web BienBanListPage SSOT · **cấm** typed CRUD / sổ 07 / invent API)
- formPattern: N/A (search list + CTA pills → child sheets · **không** in-page form)
- thisAction: List BB-01 only · GET+search · BB-07 write-nav · cards → detail nav · guest → login
- route_a: Tab field · PatrolHome quick `bien-ban` → push `#BB-01` · back → Field · tabs=none · deep link n/a P1
- ios/android repo: reuse · kit_missing_confirm=implement_kit (Design map)
- T-BE / T-BFF: n/a · GET petitions LIVE · Step 4b SKIP · Mobile.Bff catch-all
- mfe / be: native · **cấm** mfeStdUrl · App→Mobile.Bff only · **cấm** ERP.*
- siblings: bien-ban-td-new · bien-ban-tk-new · bien-ban-detail (enqueue · **cấm** start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | BB-01 |
| search | Tìm mã, tuyến, nội dung… | Text search | debounce GET |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | BB-07 write-nav |
| row.code/status/kind/route/km/content | card | List card | → detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake rows |
| guestLogin | Đăng nhập | Button primary | !auth |
| export / filter chips | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-BB-LIST · BB-01 · BB-07 · DES-MOB-BB-CARD · DES-MOB-BB-GUEST · data-list-surface=cards
- filter=search · export=none · tabs=none · entry=Field/PatrolHome
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50
- OUT: invent api/v1/bien-ban · ERP.* · POST · GET by id · journal/finding · export · GPS list
- T-BB-IOS-01..02 · T-BB-AND-01..02 · T-BE n/a · T-BB-QA-01
- next: /agent-dev-ios → /agent-dev-android · e2eQa queued /agent-qa-mobile
- live gap: BienBan feature MISSING dual · PatrolHome quick `bien-ban` DELTA · BE petitions LIVE

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/task/bien-ban.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md
