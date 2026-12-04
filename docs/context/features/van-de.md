# Context — van-de (mobile · Quản lý vấn đề)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| title | [Mobile] Quản lý vấn đề |
| des | `DES-MOB-VD-LIST` (Design next) |
| zone | `INC-L` · web `IncidentListPage` |
| packKind | `list` |
| changeScope | `new_page` (native greenfield · **≠** overwrite peer) |
| parent | Home tile «Vấn đề» · shell tab Incident · back → `trang-chu` |
| domain | Incident · `IncidentDto` / `rmms_incidents` — cite peer CTX `incident-list.md` · `web-rmms-incident.md` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Incident (+ Patrol · Integration cite) — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/incident/incidents` |
| peers | `incident-list` · `web-rmms-incident` · `ban-do` · `cong-viec` · `trang-chu` |
| siblings | `van-de-moi` · `van-de-detail` · `van-de-checklist` · `van-de-trao-doi` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn list **Quản lý vấn đề**: segment list/map · filter sheet+chips · org band · cards · FAB tạo (nav) |
| Persona | Tuần đường · tuần kiểm · hiện trường · Manager (org band) |
| Entry | Home tile «Vấn đề» · shell tab `incident` |
| DoD | Dual INC-L · GET list thật qua BFF · filter persist · FAB/banner/checklist/card nav siblings · **cấm** mfeStdUrl · **cấm** invent `api/v1/van-de` · **cấm** mock list SSOT |

## 2. Design / UI (zone ids)

| Zone | Pattern | Notes |
|------|---------|-------|
| `INC-L` | Full list | LargeTitle «Quản lý vấn đề» · back parent |
| `segment` | Danh sách / Bản đồ sự cố | map = embed peer Gis (`ban-do`) |
| `filter.sheet` + `chips` | Bottom sheet + status/severity chips | sessionStorage `rmms.incident.listFilter` |
| `orgBand` | Manager summary | `page.summary` · group |
| `card.*` | Rich card | title/type/place/discoverer/phone/time/gps/status/thumb · press → detail |
| `fabCreate` / `banner.vis` | FAB + banner (write) | → `van-de-moi` |
| `btnChecklist` | Toolbar (write) | → `van-de-checklist` |

**Không** gộp: create/detail/checklist/chat forms · Excel/export · typed CRUD · peer overwrite.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `incident/incidents` | `IncidentsController.GetList` | **Live** — list + filters |
| GET | `integration/road-routes/search` | Integration | **Live** — filter route |
| GET | `patrol/sessions/{id}` · `patrol/findings` | Patrol | optional `?sessionId=` |
| POST/PUT/DELETE / close / assign / export | — | — | **OUT** slug list |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** invent `api/v1/van-de` · App→RMMS host trực tiếp · ERP.*.

## 4. Sibling / peer (không gộp slug)

| Slug | Quan hệ |
|------|---------|
| `trang-chu` | Entry / back |
| `van-de-moi` | FAB / banner · enqueue |
| `van-de-detail` | Card / detail icon · enqueue |
| `van-de-checklist` | Header · enqueue |
| `van-de-trao-doi` | Chat icon · enqueue |
| `ban-do` | Segment map embed · peer · **không** overwrite |
| `cong-viec` | Assign icon `?mode=assign` · peer |
| `incident-list` / `web-rmms-incident` | Legacy / web peer CTX · cite only |

## 5. Copy / empty (live-only)

| State | Copy |
|-------|------|
| Empty | Chưa có vấn đề |
| Filter empty | Không có vấn đề khớp bộ lọc. |
| Fail load | Không tải danh sách. Thử lại. |
| Offline | Mất sóng — không giả dữ liệu. |
| Loading | Đang tải… |
| Datetime | ICT · empty `—` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T18:13:57.390Z` |
