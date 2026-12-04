# Design — cau-hinh-chuc-vu (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_084c2d54`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `cau-hinh-chuc-vu` |
| Title | [Mobile] Cấu hình chức vụ |
| Role | `design` |
| thisAction | Sheet list+in-page form only · gate LinmSoft · GET init-data + list · POST/PUT job-titles |
| parent | `toi` `#meChucVu` · back → toi · **không** gộp shell |
| peer | `job-title` Master · `web-rmms-role-gate` · `xac-nhan-tuyen` (flag consumer) — **cấm** overwrite |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle`/`LinmTopBar` · search · list row · checkbox/radio · picker · text · primary/ghost · inline error dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `ChucVuConfigPage` zone `RG-02` |
| formPattern | search list + add/edit in-page form (view Enable/Default · flags · code/name) |
| analyHash | `sha256:chuc-vu-analy-20261119a` |
| updatedAt | `2026-11-20T01:25:00.000Z` |
| taskId | `task_084c2d54` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/cau-hinh-chuc-vu.md` |
| DEM | **N/A** · zone web `RG-02` (hash skip) |
| CH | `_data-analy/cau-hinh-chuc-vu-control-hint.md` |
| RD | `_data-analy/cau-hinh-chuc-vu-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-CV-01..17 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll list **hoặc** in-page form (toggle `form`) · **tabs: none** · **filter: search only** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Cấu hình chức vụ» + back «Quay lại» · **không** TabBar trên slug |
| Gate | `isLinmSoftSession` only · else replace → `/web-rmms-role-gate` |
| Action this slug | Search GET · row → edit form · Thêm → EMPTY_FORM · Lưu POST\|PUT · Huỷ → list · **cấm** DELETE CTA |
| Carry | edit PUT gửi `titleGroup` + `packageHint` từ row (không form field UI) |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-CHUC-VU` `RG-02` `#chucVuPage` | Cấu hình chức vụ | list ↔ form |
| `#listPane` | Danh sách | search · Thêm · rows |
| `#search` | Tìm chức vụ | submit → GET |
| `#btnBack` | Quay lại | → `toi` |
| `#btnAdd` | Thêm chức vụ | EMPTY_FORM |
| `#row.{id}` | code · name · views | press → edit |
| `#row.hidden` | Đã ẩn | badge !isActive |
| `#formPane` | Form add/edit | matrix · flags · code/name |
| `#enable.{view}` / `#default.{view}` | Enable / Default | checkbox + radio |
| `#requireRouteConfirm` | Bắt buộc xác nhận đoạn tuyến | checkbox |
| `#allowUserDataAccess` / `#userDataAccess` | nhân sự / loại | checkbox + select |
| `#isActive` / `#code` / `#name` | Hoạt động / Mã / Tên | checkbox · text |
| `#save` / `#cancel` | Lưu / Huỷ | POST\|PUT / clear |
| `#formError` / `#listError` | lỗi | validation / API |
| `#listEmpty` / `#listLoading` | empty / loading | «Chưa có chức vụ» / «Đang tải…» |

### IA lock

```
toi #meChucVu → gate isLinmSoftSession
  !LinmSoft → replace /web-rmms-role-gate
  OK → /cau-hinh-chuc-vu · RG-02 (DES-MOB-CHUC-VU)
    mount → GET init-data + GET job-titles?page=1&pageSize=200
    search submit → GET ?search=
    Thêm → EMPTY_FORM (code editable · isActive=true)
    row press → form hydrate (code disabled · carry titleGroup/packageHint)
    Lưu create → needName/Code/Default/Access → POST
    Lưu edit → needName/Default/Access → PUT + carry
    Huỷ / save 200 → clear form → list reload
    Quay lại → toi
    fail → formError/listError · cấm fake rows / fake 200
```

**Cấm** invent export/DELETE · Master `/mas/chuc-vu` · mfeStdUrl · ERP.* · raw alert · hardcode views lệch init-data · free-text chức vụ ngoài catalog.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Cấu hình chức vụ | `LinmLargeTitle` / `LinmTopBar` | RG-02 |
| search | Tìm chức vụ | search field | placeholder «Mã hoặc tên» · GET search |
| btnBack | Quay lại | ghost / nav | → `toi` |
| btnAdd | Thêm chức vụ | `LinmPrimaryButton` | EMPTY_FORM |
| listLoading | Đang tải… | indicator | mount / search |
| listError | Không tải được danh sách | Text error | **cấm** fake rows |
| listEmpty | Chưa có chức vụ | empty state | items=[] |
| row.code / row.name | mã / tên | list row | press → edit |
| row.viewSummary | views · flags | caption | Default tag · route · access |
| row.hidden | Đã ẩn | badge | !isActive |
| enable.{view} | Enable | checkbox rows | init-data views · normalize → quan-ly |
| default.{view} | Default | radio | viewCode ∈ enabled · needDefault |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | checkbox | peer xac-nhan-tuyen |
| allowUserDataAccess | Cho phép truy cập dữ liệu nhân sự | checkbox | gates select |
| userDataAccess | Loại truy cập | picker | None…System · needAccess nếu allow |
| isActive | Hoạt động | checkbox | default true |
| code | Mã | text | create only · disabled edit · **cấm** Guid |
| name | Tên | text | needName |
| titleGroup / packageHint | — | Hidden carry | GET → PUT only |
| save | Lưu | primary | POST create / PUT edit · busy disable |
| cancel | Huỷ | ghost | clear → list |
| formError | needName/Code/Default/Access / API | Text error | **cấm** raw alert |
| export / DELETE / Master | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| gate-deny | replace role-gate · **không** mock allow |
| loading | listLoading · form hidden |
| list | rows · search · Thêm |
| empty | listEmpty |
| list-error | listError · retry via search/back |
| form-create | EMPTY_FORM · code on · title «Thêm» |
| form-edit | hydrate · code off · carry hidden |
| invalid | formError need* · save blocked |
| saving | busy «Đang lưu…» · fields disabled |
| save-ok | toast optional · form clear · list reload |
| save-fail | formError · **cấm** fake 200 |
| offline | listError/formError · **cấm** fake data |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `RG-02` · `#chucVuPage` · `DES-MOB-CHUC-VU` · `#listPane` / `#formPane` |
| SSOT | control-hint · ChucVuConfigPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html` |
| Board | `ios/index.html` · `android/index.html` |
| Interactivity | search filter · add/edit toggle · enable→default · allow→access · validate · save/cancel |

## 6. Kit & bind

| Web chrome | Kit dual | Bind |
|------------|----------|------|
| `.root` RG-02 | sheet page | LargeTitle + scroll |
| `.card` list | search + actions | GET list |
| `.item` | pressable row | → form |
| view matrix | checkbox + radio | enabledViewCodes + viewCode |
| flags + select + inputs | form fields | §B real-data |
| `.btn` primary/ghost | CTA | POST/PUT / cancel |
| `.err` | inline error | validation / API |

**API:** `GET integration/job-titles/init-data` · `GET/POST/PUT integration/job-titles` · Mobile.Bff `JobTitlesMobileController` · DOMAIN Integration · **cấm** ERP.* · **cấm** invent `cau-hinh-chuc-vu` resource.

## 7. OUT / cấm

- DELETE CTA · export toolbar · filter chip bar · Master `/mas/chuc-vu` Kind B  
- mfeStdUrl · WebView HTML-as-app · ERP.* / Domains/Master  
- Mock list khi BFF OK · hardcode views lệch init-data · raw alert  
- Gộp `toi` / role-gate / `job-title` Master artifacts  

## 8. design_confirm

| | |
|--|--|
| autoApprove | ON |
| design_confirm | **approve** |
| real_view_parity | v1 |
| next | `/agent-sa-mobile` · then TL · `/agent-dev-ios` + `/agent-dev-android` · QA queued e2e |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:25:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-design-20261120a |
| status | confirmed |
| taskId | task_084c2d54 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
