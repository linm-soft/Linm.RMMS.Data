# Handoff compact — data_analy

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T18:16:00.000Z
taskId: task_1dc26712

## Decisions
- changeScope: new_page (native sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** typed Kind B / Master pack)
- formPattern: search list + add/edit form (view Enable/Default matrix · flags · code/name)
- mfe / be: BY-URL `/cau-hinh-chuc-vu` → ChucVuConfigPage · GET init-data · GET/POST/PUT `integration/job-titles` · Mobile.Bff JobTitlesMobileController · DOMAIN Integration · **cấm ERP.***
- entry: toi `#meChucVu` · gate `isLinmSoftSession` else → `/web-rmms-role-gate`
- open questions: CTX file MISSING (GAP-F-CV-01) — PO tạo; không block DoR analy
- filter: search only · export: none · DELETE CTA: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Cấu hình chức vụ | LargeTitle | RG-02 |
| search | Tìm chức vụ | Text search | GET search |
| btnBack / btnAdd | Quay lại / Thêm | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | press → edit |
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
- demo=N/A · filter=search · export=none

## API / tasks (ids only)
- GET integration/job-titles/init-data
- GET integration/job-titles?search=&page=1&pageSize=200
- POST integration/job-titles
- PUT integration/job-titles/{id}
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE CTA · export · Master `/mas/chuc-vu`
- peers: toi · web-rmms-role-gate · job-title (cite) · xac-nhan-tuyen (flag consumer)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: gate/list/form/save · titleGroup+packageHint carry PUT

## UNCLEAR
- none (CTX MISSING = GAP for PO · analy DoR PASS)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-action-tree.md
- ctx: MISSING → peer /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/job-title.md · toi.md
