# Handoff compact — design

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:25:00.000Z
taskId: task_084c2d54
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:chuc-vu-analy-20261119a

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- thisAction: Sheet RG-02 only · gate LinmSoft · GET init-data + list · POST/PUT · **không** gộp Master/toi/role-gate
- parent: toi `#meChucVu` · deny → /web-rmms-role-gate · back → toi
- kit_missing_confirm: implement_kit · LargeTitle/TopBar · search · list row · checkbox/radio · picker · text · primary/ghost · inline error dual
- mfe / be: native · GET/POST/PUT integration/job-titles · init-data · Mobile.Bff · **cấm** ERP.* · **cấm** mfeStdUrl
- carry: titleGroup+packageHint PUT hidden · code create-only
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master /mas/chuc-vu
- open questions: none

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
- DES-MOB-CHUC-VU · RG-02 · data-feature=web-rmms-role-gate · data-testid=rmms-chuc-vu-page · #chucVuPage · #listPane · #formPane
- filter=search · export=none · tabs=none · tabBar=hidden
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET init-data · GET/POST/PUT integration/job-titles
- OUT: invent cau-hinh-chuc-vu · ERP.* · DELETE · export · Master /mas/chuc-vu
- peers: toi · web-rmms-role-gate · job-title · xac-nhan-tuyen
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md
