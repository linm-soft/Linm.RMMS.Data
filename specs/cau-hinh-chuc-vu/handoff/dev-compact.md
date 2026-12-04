# Handoff compact — dev

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:45:00.000Z
taskId: task_ccbc5da7
autoApprove: ON
e2eQa: ON
analyHash: sha256:chuc-vu-analy-20261119a
bffContentHash: sha256:chuc-vu-bff-20261119a

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- thisAction: Sheet RG-02 only · gate LinmSoft · GET init-data + list · POST/PUT · Me `#meChucVu`
- ownership: UI iOS+Android · BFF JobTitlesMobileController live · Step 4b SKIP · **cấm** mfeStdUrl
- verify: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- carry: titleGroup+packageHint PUT · code create-only · offline block save+formError
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master /mas/chuc-vu · e2e Dev
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| pageTitle | Cấu hình chức vụ | LargeTitle/TopBar | — |
| search | Tìm chức vụ | Text search | GET job-titles?search= |
| btnBack / btnAdd | Quay lại / Thêm | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | GET → edit |
| enable/default | Enable / Default | Checkbox / Radio | init-data views |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | POST/PUT |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | POST/PUT |
| isActive / code / name | Hoạt động / Mã / Tên | Checkbox / Text | POST code+name · PUT name |
| save / cancel | Lưu / Huỷ | Button | POST\|PUT / clear |
| formError | validation / API | Text error | need*/offline |

## Screens / zones (ids only)
- DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane` · Me `#meChucVu`
- filter=search · export=none · tabBar=hidden · deny→Me role-gate
- mfeStdUrl=cấm · peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- API-01 GET integration/job-titles/init-data
- API-02 GET integration/job-titles?search=&page=1&pageSize=200
- API-03 POST integration/job-titles
- API-04 PUT integration/job-titles/{id}
- T-IOS-CV · T-AND-CV done · T-BE n/a · T-QA-CV-01 queued
- next: /agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md
