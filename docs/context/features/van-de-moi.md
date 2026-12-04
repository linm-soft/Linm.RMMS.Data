# Context — van-de-moi (mobile · Ghi sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| title | [Mobile] Ghi sự cố |
| des | `DES-MOB-INC-FORM` · capture `INC-CAP` |
| zone | `INC-N` · web `IncidentCreatePage` · route `/van-de/moi` |
| packKind | `sheet` |
| changeScope | `new_page` (native greenfield · **≠** overwrite peer `incident-create` / `phan-anh`) |
| parent | `van-de` FAB / banner · Home quick «Ghi sự cố» · back → `van-de` |
| domain | Incident · `CreateIncidentRequest` / `rmms_incidents` — cite peer CTX `incident-create.md` · `web-rmms-incident.md` · `web-rmms-cam-incident.md` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Incident (+ Patrol · Integration · Gis · File/AiVision cite) — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/incident/incidents` (+ asset-types · checklist · sessions · gis · files) |
| peers | `incident-create` · `phan-anh` · `web-rmms-incident` · `web-rmms-cam-incident` · `anh-vi-tri` · `chup-hien-truong` |
| siblings | `van-de` · `van-de-detail` · `van-de-checklist` · `van-de-trao-doi` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Ghi sự cố** (sheet→screen): pick loại TS → form kind/checklist/ảnh/GPS/ca/severity/mô tả → **Tạo vấn đề** (POST) · capture sheet pin |
| Persona | Tuần đường · tuần kiểm · hiện trường (write) · Manager view-only theo roleCaps |
| Entry | `van-de` FAB / banner VIS · `trang-chu` quick «Ghi sự cố» |
| DoD | Dual `INC-N` · pick+form · live sessions · GPS Pattern B · POST Create · offline queue · **cấm** mfeStdUrl · **cấm** invent `api/v1/van-de*` · **cấm** fake GPS |

## 2. Design / UI (zone ids)

| Zone | Pattern | Notes |
|------|---------|-------|
| `INC-N` | Sheet→screen | LargeTitle «Ghi sự cố» · back → `van-de` · owns chrome title |
| `screen=pick` | Asset type grid | known/unknown · search · GET asset-types |
| `screen=form` | Create form | kind pills · checklist · PhotoRow · chainage · session · GPS · severity · desc · resolved |
| `INC-CAP` | Capture sheet | `IncidentCaptureSheet` · pin object · RouteCapture · Hủy/Lưu · openCapture / `anh-vi-tri` |
| `btnCreate` | Primary | «Tạo vấn đề» → POST · toast · nav detail/list |
| `gpsDeny` | Modal | `DES-MOB-GPS-DENY` · **cấm** fake |

**Không** gộp: list `van-de` · detail · checklist admin · chat · VIS `chup-hien-truong` · FieldReflect chrome `phan-anh` · `#sheet-incident` quick · Excel/export · typed CRUD.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `integration/asset-types` | AssetTypes | **Live** — pick |
| GET | `incident/checklist?assetTypeCode=` | Incident checklist | **Live** — form known |
| GET | `incident/incidents/init-data` | Incidents init | **Live** — severity/type catalogs (optional bind) |
| GET | `patrol/sessions` | PatrolSessions | **Live** — sessionStamp · **live-only** |
| GET | `gis/streets/search` | Gis | **Live** — route stamp near GPS |
| POST | `incident/incidents` | Incidents.Create | **Live** — Tạo vấn đề |
| POST | `incident/image-marks` | image marks | optional pins |
| POST/PUT | `files/*` · `ai-vision/uploads*` | File / AiVision | capture peer |
| POST | `ai-vision/detect` | Detect | optional · **không** gộp VIS slug |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** invent `api/v1/van-de*` · App→RMMS host trực tiếp · ERP.*.

## 4. Sibling / peer (không gộp slug)

| Slug | Quan hệ |
|------|---------|
| `van-de` | Parent list · FAB/banner entry · back |
| `trang-chu` | Quick «Ghi sự cố» |
| `van-de-detail` | After create nav |
| `anh-vi-tri` | shared_action openCapture |
| `chup-hien-truong` | banner VIS peer · **OUT** form |
| `phan-anh` / `field-reflect` / `incident-create` | Same `IncidentCreatePage` · **khác** chrome/route · **không** overwrite |
| `van-de-checklist` / `van-de-trao-doi` | Siblings · **không** gộp |

## 5. Copy / empty (live-only)

| State | Copy |
|-------|------|
| Pick title | Chọn loại tài sản |
| Form title | Ghi sự cố |
| Types empty | Không có loại tài sản |
| Types fail | Không tải được loại tài sản |
| Sessions empty | Không có ca đang tuần |
| Sessions fail | Không tải được ca tuần |
| GPS deny | Chưa cấp quyền · modal `DES-MOB-GPS-DENY` |
| GPS poor | Sai số > 30 m |
| Toast ok | Đã tạo vấn đề |
| Offline | Mất sóng — queue Create · **cấm** fake 200 |
| Leave dirty | Rời form? |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T08:05:22.278Z` |
