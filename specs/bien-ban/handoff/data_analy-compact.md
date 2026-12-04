# Handoff compact — data_analy

schemaVersion: 1
feature: bien-ban
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T19:26:00.000Z
taskId: task_9c1c605a

## Decisions
- changeScope: new_page (native list cards · web BienBanListPage SSOT · **cấm** typed CRUD / sổ 07 form)
- formPattern: search list + CTA pills → child sheets (create TD/TK / detail) · **không** in-page form
- mfe / be: BY-URL `/bien-ban` → BienBanListPage · GET `patrol/petitions?kind=hanh-lang` · Mobile.Bff proxy · DOMAIN Patrol · **cấm ERP.***
- entry: home/Field · guest → login
- open questions: CTX `bien-ban.md` MISSING (GAP-F-BB-01) — PO tạo từ peer `web-rmms-bien-ban.md`; không block DoR analy
- filter: search only · export: none · status/route chips P1: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | BB-01 |
| search | Tìm mã, tuyến, nội dung… | Text search | GET search debounce |
| btnCreateTd / btnCreateTk | Từ tuần đường / tuần kiểm | Button chip | → child sheets |
| row.code/status/kind/route/km/content | card | List card | press → detail |
| empty/error/loading | states | Empty/Error/Loading | cấm fake rows |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- BB-01 · BB-07 (CTA pills) · data-list-surface=cards
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=search · export=none

## API / tasks (ids only)
- GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50
- OUT on list: POST petitions · GET by id · journal/finding · invent bien-ban · ERP.* · export
- peers enqueue: bien-ban-td-new · bien-ban-tk-new · bien-ban-detail
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: auth/search/list RO status

## UNCLEAR
- none (CTX MISSING = GAP for PO · analy DoR PASS)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/bien-ban-action-tree.md
- ctx: MISSING → peer /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-bien-ban.md
