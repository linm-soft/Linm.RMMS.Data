# Cấu hình chức vụ — Feature Context (mobile sheet · web `/cau-hinh-chuc-vu`)

> **Slug:** `cau-hinh-chuc-vu` · **Module:** WebRmms mobile config · **Phase:** web-mobile-to-native  
> **Status:** CTX · **sourceKind:** MFE `ChucVuConfigPage` · BY-URL `/cau-hinh-chuc-vu`  
> **Kind:** **sheet** — list + in-page form CRUD catalog · **cấm** typed Kind B / Master pack / ERP.*  
> **packKind:** `sheet` · **demo:** N/A · zone `RG-02`  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsChucVu/ChucVuConfigPage.tsx` · `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · Integration `job-titles` · **cấm ERP.*** · **cấm** invent `cau-hinh-chuc-vu` resource  
> **Peer:** Master `job-title` (`/mas/chuc-vu`) · parent `toi` `#meChucVu` · gate `web-rmms-role-gate` · flag consumer `xac-nhan-tuyen`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet native **Cấu hình chức vụ**: tìm + list catalog · thêm/sửa in-page (view enable/default · flags · mã/tên) |
| Persona | LinmSoft session only (host config) |
| App hiện có | Web MFE `/cau-hinh-chuc-vu` live · native greenfield dual |
| DoD | Dual SwiftUI + Compose · list+CRUD = BFF thật · gate LinmSoft · **không** DELETE/export |
| Align | Native only · **cấm** `mfeStdUrl` · **≠** Master `/mas/chuc-vu` |
| Entry | `toi` `#meChucVu` · `isLinmSoftSession` else → `/web-rmms-role-gate` |

## 2. Design / UI (`RG-02` · `data-feature=web-rmms-role-gate` · `data-testid=rmms-chuc-vu-page`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Cấu hình chức vụ | LargeTitle |
| search | Tìm chức vụ | placeholder «Mã hoặc tên» · GET `search` |
| btnBack | Quay lại | → `toi` |
| btnAdd | Thêm chức vụ | EMPTY_FORM |
| row.* | code · name · viewSummary | press → edit · badge «Đã ẩn» |
| form.enabledViews / viewCode | Enable / Default | checkbox + radio từ init-data |
| form.requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | checkbox · peer `xac-nhan-tuyen` |
| form.allowUserDataAccess / userDataAccess | nhân sự / loại | checkbox + select None…System |
| form.isActive / code / name | Hoạt động / Mã / Tên | code create-only · name required |
| titleGroup / packageHint | (hidden) | carry GET→PUT · **không** Master form fields |
| save / cancel | Lưu / Huỷ | POST create · PUT edit |

tabs: none · filter: search only · export: none · DELETE CTA: none

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Note |
|--------|--------------------|------|
| GET | `integration/job-titles/init-data` | views[] · normalize legacy → `quan-ly` |
| GET | `integration/job-titles?search=&page=1&pageSize=200` | list |
| POST | `integration/job-titles` | create · code required |
| PUT | `integration/job-titles/{id}` | update · carry titleGroup+packageHint |

DOMAIN-MAP **Integration** · Mobile.Bff `JobTitlesMobileController` · **cấm** Domains/Master · **cấm** ERP.*  
Peer Master `job-title` có DELETE trên web Master — **slug này không** ship DELETE CTA.

## 4. Action tree

Xem `specs/_data-analy/cau-hinh-chuc-vu-action-tree.md`. 1 slug sheet · add/edit in-page · **không** enqueue child.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-CV-01 | CTX created this PO turn |
| GAP-F-CV-02 | Export / DELETE OUT |
| GAP-F-CV-03 | titleGroup/packageHint carry-only |
| GAP-F-CV-04 | Peer Master `job-title` · **cấm** gộp `/mas/chuc-vu` |

## 6. Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T01:18:00.000Z |
| status | confirmed |
| taskId | task_5810191f |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T18:52:30.770Z` |
