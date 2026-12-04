# Handoff compact — po

schemaVersion: 1
feature: bien-ban
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T19:28:00.000Z
taskId: task_e4e094a0

## Decisions
- changeScope: new_page (native dual list · web BienBanListPage SSOT · **cấm** typed CRUD / sổ 07 / invent API)
- formPattern: search list + CTA pills → child sheets · **không** in-page form
- mfe / be: BY-URL `/bien-ban` · GET `patrol/petitions?kind=hanh-lang` · Mobile.Bff · DOMAIN Patrol · **cấm ERP.*** · **cấm** mfeStdUrl
- entry: home/Field · guest → login
- filter: search only · export: none · status/route chips P1: none
- CTX: `docs/context/features/bien-ban.md` created (GAP-F-BB-01 closed)
- open: child sheets enqueue riêng · Design dual + reviewUrl next

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | BB-01 |
| search | Tìm mã, tuyến, nội dung… | Text search | debounce GET |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | → child sheets |
| row.code/status/kind/route/km/content | card | List card | → detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake rows |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- BB-01 · BB-07 · data-list-surface=cards
- Device AC: AC-01…AC-10 dual iOS+Android
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=search · export=none

## API / tasks (ids only)
- GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50
- OUT: POST · GET by id · journal/finding · invent bien-ban · ERP.* · export
- peers enqueue: bien-ban-td-new · bien-ban-tk-new · bien-ban-detail
- T-*: (TL next)

## real-data
- §A/B: yes · §D map: none · §E: auth/search/list RO status
- analyHash: sha256:bien-ban-analy-list-20261119a · **no rescan**

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/bien-ban.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/handoff/data_analy-compact.md
