# Handoff compact — sa

schemaVersion: 1
feature: bien-ban
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:33:00.000Z
taskId: task_3701c35d
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:bien-ban-sa-sol-20261120a
bffContentHash: sha256:bien-ban-bff-list-20261119a
priorDesignHash: sha256:bien-ban-design-list-20261120a

## Decisions
- changeScope: new_page (native dual list cards · web BienBanListPage SSOT · **cấm** typed CRUD / sổ 07 / invent API)
- formPattern: N/A (search list + CTA pills → child sheets · **không** in-page form)
- domain: Patrol · reuse `patrol/petitions` · BFF catch-all · Step 4b SKIP
- thisAction: List BB-01 only · GET + search · write-nav siblings · **không** gộp td-new/tk-new/detail
- mfe / be: native · **cấm** mfeStdUrl · App→Mobile.Bff only · **cấm** ERP.*
- empty: live-only [] · **cấm** mock
- offline: GET fail → toast/retry · **cấm** invent queue / fake cache SSOT
- GPS: lat/lng OUT list · map=none · **cấm** invent GeoJSON · **cấm** fake GPS
- filter: search only · export: none · status/route chips P1: none
- gates: tz n/a P1 · xco forward-only · share n/a
- siblings: bien-ban-td-new · bien-ban-tk-new · bien-ban-detail (enqueue riêng · cấm start)
- open questions: none · GAP-F-BB-01/02 closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | BB-01 |
| search | Tìm mã, tuyến, nội dung… | Text search | debounce GET |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | BB-07 → child |
| row.code/status/kind/route/km/content | card | List card | → detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake rows |
| guestLogin | Đăng nhập | Button primary | !auth |
| export / filter chips | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-BB-LIST · BB-01 · BB-07 · DES-MOB-BB-CARD · DES-MOB-BB-GUEST · data-list-surface=cards
- filter=search · export=none · tabs=none · toolbar=title shell
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50
- OUT: invent api/v1/bien-ban · ERP.* · POST · GET by id · journal/finding · export
- T-BB-IOS-01..02 · T-BB-AND-01..02 · T-BB-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md
