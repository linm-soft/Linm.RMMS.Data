# Context — van-de-checklist (mobile · Mẫu kiểm tra theo loại tài sản)

| Field | Value |
|-------|-------|
| feature | `van-de-checklist` |
| title | [Mobile] Mẫu kiểm tra theo loại tài sản |
| des | `DES-MOB-INC-CFG` (Design next) |
| zone | `INC-CFG` · web `IncidentChecklistConfigPage` · route `/van-de/checklist` |
| packKind | `sheet` |
| changeScope | `new_page` (native greenfield · BY-URL sheet · **≠** overwrite create checklist ticks) |
| parent | `van-de` toolbar «Mẫu kiểm tra» · back → `van-de` |
| domain | Incident · `IncidentChecklist*` / asset checklist catalog — cite peer `van-de.md` · `van-de-moi.md` · web `IncidentChecklistConfigPage` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Incident (+ Integration asset-types) — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/incident/checklist` (+ `integration/asset-types`) |
| peers | `van-de` · `van-de-moi` · `web-rmms-incident` |
| siblings | `van-de` · `van-de-moi` · `van-de-detail` · `van-de-trao-doi` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet **admin mẫu checklist**: tìm/chọn loại TS → load tabs/lines → thêm/sửa/xóa/show/reorder · **không** tick checklist khi ghi sự cố |
| Persona | Admin / ADMIN-RMMS (delete) · write role config mẫu · Manager/field read theo roleCaps |
| Entry | `van-de` `btnChecklist` toolbar |
| DoD | Dual `INC-CFG` · live asset-types + checklist CRUD qua BFF · delete gate Admin · **cấm** mfeStdUrl · **cấm** invent `api/v1/van-de*` · **cấm** ship mock catalog |

## 2. Design / UI (zone ids)

| Zone | Pattern | Notes |
|------|---------|-------|
| `INC-CFG` | Sheet→screen | Title «Mẫu kiểm tra theo loại tài sản» · back → `van-de` |
| `assetSearch` | Search + pick list | GET asset-types · fold VN · top 8 matches |
| `tabs` | Segment / tunnel tabs | khi >1 tab · sortOrder |
| `checklist` | Edit rows | show · name · Lên/Xuống · Sửa · Xóa (Admin) |
| `actions` | Secondary + Primary | «Thêm tab» · «Thêm hạng mục» |
| `checklist-confirm` | Inline confirm | name input hoặc delete confirm · Lưu / Hủy |

**Không** gộp: list `van-de` · create `van-de-moi` tick UI · detail · chat · Excel/export · typed Kind A–G.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `integration/asset-types` | AssetTypes | **Live** — pick |
| GET | `incident/checklist?assetTypeCode=` | IncidentChecklist.Get | **Live** |
| POST | `incident/checklist/tabs` | CreateTab | **Live** |
| PATCH | `incident/checklist/tabs/{id}` | PatchTab | **Live** · name / showOnTemplate / sortOrder |
| DELETE | `incident/checklist/tabs/{id}` | DeleteTab | **Live** · Admin 403 |
| POST | `incident/checklist/lines` | CreateLine | **Live** |
| PATCH | `incident/checklist/lines/{id}` | PatchLine | **Live** · name / show / sortOrder |
| DELETE | `incident/checklist/lines/{id}` | DeleteLine | **Live** · Admin 403 |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** invent `api/v1/van-de*` · App→RMMS host trực tiếp · ERP.*.

## 4. Sibling / peer (không gộp slug)

| Slug | Quan hệ |
|------|---------|
| `van-de` | Parent list · entry toolbar · back |
| `van-de-moi` | Consumer GET checklist (ticks) · **không** admin CRUD |
| `van-de-detail` / `van-de-trao-doi` | Siblings · **không** gộp |
| `web-rmms-incident` | Web SSOT page · cite only |

## 5. Copy / empty (live-only)

| State | Copy |
|-------|------|
| Title | Mẫu kiểm tra theo loại tài sản |
| Asset search | Tìm loại tài sản |
| Pick hint | Chọn loại tài sản. |
| Loading | Đang tải mẫu… |
| Empty tabs | Chưa có tab. Thêm tab để bắt đầu. |
| Name required | Nhập tên. |
| Fail save | Không lưu được. |
| Delete confirm | Xóa hạng mục này? |
| Confirm save | Lưu hạng mục này? |
| Save / Cancel | Lưu / Hủy |
| Add tab / line | Thêm tab / Thêm hạng mục |
| Show / Edit / Delete / Up / Down | Hiện / Sửa / Xóa / Lên / Xuống |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T09:58:22.710Z` |
