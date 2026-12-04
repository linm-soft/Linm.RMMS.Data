# Handoff compact — sa

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:30:00.000Z
taskId: task_b5eb0014
autoApprove: ON
e2eQa: ON
solution_confirm: approve
analyHash: sha256:chuc-vu-analy-20261119a
bffContentHash: sha256:chuc-vu-bff-20261119a

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- thisAction: Sheet RG-02 only · gate LinmSoft · GET init-data + list · POST/PUT · **không** gộp Master/toi/role-gate
- ownership: UI iOS+Android · BFF JobTitlesMobileController · RMMS Integration job-titles · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none · BFF/WebService **no change**
- gates: TZ=n/a · XCO=forward-only · SHARE=n/a
- mobile: offline→block save+formError · GPS n/a · kit dual · tabBar=hidden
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
| enable/default | Enable / Default | Checkbox / Radio | init-data views → enabledViewCodes/viewCode |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | POST/PUT |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | POST/PUT · None…System |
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
- OUT: GET by id wire · DELETE · invent · ERP.* · export · Master
- peers: toi · web-rmms-role-gate · job-title · xac-nhan-tuyen
- T-CV-IOS-01..03 · T-CV-AND-01..03 · T-BE n/a · T-CV-QA-01 queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md
