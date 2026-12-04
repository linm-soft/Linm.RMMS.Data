# Handoff compact — team_lead

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T18:35:00.000Z
taskId: task_9f1d2986
autoApprove: ON
e2eQa: ON
route_confirm: approve
analyHash: sha256:chuc-vu-analy-20261119a
bffContentHash: sha256:chuc-vu-bff-20261119a

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- thisAction: Sheet RG-02 only · gate LinmSoft · GET init-data + list · POST/PUT · **không** gộp Master/toi/role-gate
- ownership: UI iOS+Android · BFF JobTitlesMobileController · RMMS Integration job-titles · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none · T-BE n/a
- route: `/cau-hinh-chuc-vu` · parent toi `#meChucVu` · deny → `/web-rmms-role-gate` · back → toi · tabBar=hidden
- kit_missing_confirm: implement_kit · LargeTitle/search/list/checkbox/radio/picker/text/primary/ghost/formError
- carry: titleGroup+packageHint PUT · code create-only
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master /mas/chuc-vu
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| pageTitle | Cấu hình chức vụ | LargeTitle | — |
| search | Tìm chức vụ | Text search | GET job-titles?search= |
| btnBack / btnAdd | Quay lại / Thêm | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | GET items → edit |
| enable/default | Enable / Default | Checkbox / Radio | init-data views |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | POST/PUT |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | POST/PUT |
| isActive / code / name | Hoạt động / Mã / Tên | Checkbox / Text | POST code+name · PUT name |
| save / cancel | Lưu / Huỷ | Button | POST\|PUT / clear |
| formError | validation / API | Text error | needName/Code/Default/Access |

## Screens / zones (ids only)
- DES-MOB-CHUC-VU · RG-02 · data-feature=web-rmms-role-gate · data-testid=rmms-chuc-vu-page · #chucVuPage · #listPane · #formPane
- filter=search · export=none · tabBar=hidden
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1

## API / tasks (ids only)
- API-01 GET integration/job-titles/init-data
- API-02 GET integration/job-titles?search=&page=1&pageSize=200
- API-03 POST integration/job-titles
- API-04 PUT integration/job-titles/{id}
- T-IOS-CV · T-AND-CV · T-BE n/a · T-QA-CV-01 queued
- OUT: invent · ERP.* · DELETE · export · Master
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/task/cau-hinh-chuc-vu.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/task/route_confirm.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md
