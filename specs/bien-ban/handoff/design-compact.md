# Handoff compact — design

schemaVersion: 1
feature: bien-ban
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:30:00.000Z
taskId: task_0e84aa3f
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:bien-ban-analy-list-20261119a
contentHash: sha256:bien-ban-design-list-20261120a

## Decisions
- changeScope: new_page (native dual list cards · web BienBanListPage SSOT · **cấm** typed CRUD / sổ 07 / invent API)
- formPattern: N/A (search list + CTA pills → child sheets · **không** in-page form)
- thisAction: List BB-01 only · search · BB-07 pills · cards → detail · guest → login
- parent: home/Field · back → Field
- kit_missing_confirm: implement_kit · LargeTitle/TopBar · search · CTA chips · list card · status badge · EmptyChrome · Toast dual
- mfe / be: native · GET patrol/petitions?kind=hanh-lang · Mobile.Bff · DOMAIN Patrol · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- filter: search only · export: none · status/route chips P1: none · map: none
- OUT: POST · GET by id · journal/finding · invent bien-ban · export · gộp create/detail
- open questions: none · GAP-F-BB-01/02 closed · child sheets enqueue riêng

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
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50
- OUT: invent api/v1/bien-ban · ERP.* · POST · GET by id · export · journal/finding
- enqueue: bien-ban-td-new · bien-ban-tk-new · bien-ban-detail
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/STATUS.md
