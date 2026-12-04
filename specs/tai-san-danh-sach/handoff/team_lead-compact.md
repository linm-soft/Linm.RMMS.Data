# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:10:00.000Z
taskId: task_ff37b6a8
contentHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (align live AssetList/AssetDetail → pack · list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- route_confirm: route_a · `/tai-san/danh-sach` alias `/asset/list` · `#sc-tai-san-danh-sach` · hub tai-san tileList → push · Back hub
- Pattern: search AL-03 debounce 320ms · pager pageSize=50 · detail `?id=` · pin ban-do · **cấm** Kind B / export / FAB
- mfe / be: native dual · GET `asset/road-assets` + `/{id}` · BFF RoadAssetsMobileController · DOMAIN Asset · Step 4b N/A · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a**
- live: AssetList/AssetDetail **PARTIAL** · thiếu pager50 · same-slug · error+retry · guest · zone pack · hub tileList toast → wire
- peer: cite AssetList · ban-do · tai-san hub · **cấm** gộp cuc-tai-san-tra-cuu · **cấm** overwrite hub
- T-IOS-TAI-SAN-DANH-SACH + T-AND-TAI-SAN-DANH-SACH = pending · next `/agent-dev-ios` → `/agent-dev-android`
- next: Dev · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | LOOKUP · detail.title |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET |
| list/row AL-04/06 | name/type/code·route·km | List/ListRow | size 50 · tap ?id= |
| empty/error/retry AL-05 | … | Empty/Text/Button | cấm demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | GET /{id} |
| pinMap AL-12 | Xem trên bản đồ | Button | ban-do?focus= |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

## Screens / zones (ids only)
- DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · data-testid=tai-san-danh-sach · alias `#sc-asset-list` OK
- tabs: none · Pattern=List(+detail same-slug) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · Detail→GET /{id} · CRUD n/a
- T-IOS-TAI-SAN-DANH-SACH: pending · `/agent-dev-ios`
- T-AND-TAI-SAN-DANH-SACH: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-DANH-SACH: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA
- OUT: invent path · CRUD · Kind B · ERP · mfeStdUrl · demoItems · e2e@TL · gộp cuc-tai-san-tra-cuu

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/task/tai-san-danh-sach.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/task/route_confirm.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=tai-san-danh-sach taskId=task_ff37b6a8 -->
