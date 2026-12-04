# Handoff compact — po

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:18:00.000Z
taskId: task_5810191f

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- APIs: GET init-data · GET/POST/PUT integration/job-titles · Mobile.Bff JobTitlesMobileController
- entry: toi `#meChucVu` · gate isLinmSoftSession else → /web-rmms-role-gate
- DoD: list+CRUD = BFF thật · carry titleGroup+packageHint PUT · dual · no DELETE/export
- CTX: docs/context/features/cau-hinh-chuc-vu.md created (GAP-F-CV-01 closed)
- open questions: none
- filter: search only · export: none · demo: N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Cấu hình chức vụ | LargeTitle | RG-02 |
| search | Tìm chức vụ | Text search | GET search |
| btnBack / btnAdd | Quay lại / Thêm chức vụ | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | press → edit · Đã ẩn |
| enable/default | Enable / Default | Checkbox / Radio | init-data views |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | peer xac-nhan-tuyen |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | None…System |
| isActive / code / name | Hoạt động / Mã / Tên | Checkbox / Text | code create-only |
| save / cancel | Lưu / Huỷ | Button | POST\|PUT |
| formError | validation / API | Text error | needName/Code/Default/Access |

## Screens / zones (ids only)
- RG-02 · data-feature=web-rmms-role-gate · data-testid=rmms-chuc-vu-page
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- action: sheet list+form only · peers toi/role-gate/job-title/xac-nhan-tuyen không gộp

## Device AC (ids)
- AC-CV-01..17 · gate · search · empty · add/edit · needName/Code/Default/Access · POST/PUT · fail no fake · cancel/back · badge · dual

## API / tasks (ids only)
- GET init-data · GET/POST/PUT integration/job-titles
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master /mas/chuc-vu
- Gaps: F-CV-01 closed · F-CV-02..04 · MOB-CV-NAV/SCR/API/KIT-01
- T-*: Design dual pack next

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cau-hinh-chuc-vu.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/data_analy-compact.md
