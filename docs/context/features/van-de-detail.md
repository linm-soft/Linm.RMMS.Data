# Context — van-de-detail (mobile · Chi tiết sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| title | [Mobile] Chi tiết sự cố |
| des | `DES-MOB-INC-DETAIL` · zone web `INC-D` |
| zone | `INC-D` · web `IncidentDetailPage` · route `/van-de/:id` |
| packKind | `sheet` (BY-URL · STATUS · surface detail screen) |
| changeScope | `new_page` (native greenfield · **≠** overwrite peer `incident-detail`) |
| parent | `van-de` card / detail icon · after `van-de-moi` create · back → `van-de` |
| domain | Incident · `IncidentDto` / `rmms_incidents` — cite peer CTX `incident-detail.md` · `web-rmms-incident.md` · `van-de.md` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Incident — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/incident/incidents/{id}` (+ close) |
| peers | `incident-detail` · `web-rmms-incident` · `van-de` · `van-de-moi` |
| siblings | `van-de-trao-doi` · `uoc-luong` · `cong-viec` · `van-de-checklist` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Chi tiết sự cố**: hero mã+TT · rows loại/tuyến/Km/mức/GPS/người/ĐT/thời gian · checklist/mô tả/kết quả · ảnh · thao tác Trao đổi / Ước lượng / Giao việc · Đóng sự cố (+ note) |
| Persona | Tuần đường · tuần kiểm · hiện trường · Manager (roleCaps close/assign) |
| Entry | `van-de` card / icon · sau Create `van-de-moi` · deep link `/van-de/:id` · `?peer=chat\|estimate` redirect |
| DoD | Dual `INC-D` · GET by id live · POST close · peer nav · **cấm** mfeStdUrl · **cấm** invent `api/v1/van-de*` · **cấm** sửa định vị / DELETE hard |

## 2. Design / UI (zone ids)

| Zone | Pattern | Notes |
|------|---------|-------|
| `INC-D` | Detail sheet→screen | Title «Chi tiết sự cố» · back → `van-de` |
| `hero` | Code + status | `code` · status label |
| `rows.*` | DetailView rows | type · route · km · severity · gps · discoverer · phone · when · checks · desc · result |
| `detail.photos` | Gallery / RouteCapture view | mediaIds · pins · **read-only** |
| `entry.chatIcon` · `peer.estimate` · `assignCta` | Peer actions | → trao-doi / uoc-luong / cong-viec |
| `close.note` · `detail.close` | Close block | roleCaps close · POST close |

**Không** gộp: list `van-de` · create `van-de-moi` · checklist admin · chat form · Excel/export · typed CRUD · sửa định vị · xóa hẳn.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `incident/incidents/{id}` | `IncidentsController.GetById` | **Live** — detail bind |
| POST | `incident/incidents/{id}/close` | `Close` · `CloseIncidentRequest.Note` opt | **Live** — Đóng sự cố |
| POST | `…/{id}/assign` | Assign | **Live** — **OUT** CTA P1 (nav `cong-viec`) |
| PUT/DELETE | `incident/incidents/{id}` | Update/Delete | **OUT** — không sửa định vị / không xóa |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** invent `api/v1/van-de*` · App→RMMS host trực tiếp · ERP.*.

## 4. Sibling / peer (không gộp slug)

| Slug | Quan hệ |
|------|---------|
| `van-de` | Parent / back · map focus `?view=map&focus=` |
| `van-de-moi` | Entry sau Create |
| `van-de-trao-doi` | CTA Trao đổi · `?id=` |
| `uoc-luong` | CTA Ước lượng · `?incidentId=` |
| `cong-viec` | CTA Giao việc · `?incidentId=&mode=assign` · roleCaps |
| `van-de-checklist` | OUT · admin sibling |
| `incident-detail` | Peer native pack · **không** overwrite |
| `ban-do` | optional GIS peer · web map-focus stays on `van-de` |

## 5. Copy / empty (live-only)

| State | Copy |
|-------|------|
| Loading | Đang tải… |
| Fail load | Không tải chi tiết. Thử lại. |
| Empty / 404 | (không tìm thấy) · back list |
| Toast close OK | Đã đóng sự cố |
| Toast close fail | Không đóng được. Thử lại. |
| GPS yes / no | Có định vị / Chưa có định vị |
| Datetime | ICT · empty `—` |
| Offline close | cần online · **cấm** fake 200 |

## 6. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-VDD-NAV-01 | Native owner slug `van-de-detail` · dual Design + reviewUrl |
| GAP-MOB-VDD-GPS-01 | Web DTO có `lat`/`lng` · bind live · **cấm** fake khi thiếu |
| GAP-MOB-VDD-ROLE-01 | close/assign gated `camIncidentAccess` roleCaps |
| GAP-MOB-VDD-PEER-01 | peer keep `incident-detail` · **không** overwrite |
| GAP-MOB-BFF-01 | proxy GetById/Close live · **cấm** invent path |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `dev` | `pending` | `2026-11-20T11:27:17.045Z` |
