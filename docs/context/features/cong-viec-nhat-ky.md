# Context — cong-viec-nhat-ky (mobile · Nhật ký xử lý)

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| title | [Mobile] Nhật ký xử lý (công việc) |
| packKind | `list` (BY-URL · timeline rows · **≠** typed CRUD) |
| changeScope | `new_page` (native greenfield · web `MntLogPage` SSOT · peer `mnt-log` / `web-rmms-mnt-log` cite only) |
| demo | **N/A** · zones web `WORK-G` · timeline `data-field=timeline` |
| parent | `cong-viec` · act.log (status=`done`) · query `?id=` · back → list |
| domain | Maintenance · WorkOrder — cite peer `mnt-log.md` · parent `cong-viec.md` · CTX web `maintenance.md` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Maintenance — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/maintenance/work-orders/{id}` |
| webPage | `MntLogPage.tsx` · route `/cong-viec/nhat-ky` · product `/work/log` · alias `/web-rmms-mnt-log` |
| peer | `mnt-log` · `web-rmms-mnt-log` — **cite only · cấm overwrite** |

## UI

Màn **Nhật ký xử lý** (native dual · BY-URL `/cong-viec/nhat-ky` · readonly):

- Entry: `cong-viec` card `act.log` khi `status=done` · `?id={woId}`
- Top bar «Nhật ký công việc» / «Nhật ký xử lý» · back → `cong-viec`
- Header WO readonly: code · title · status badge · route · workType
- Timeline dọc (client derive từ `WorkOrderDto`) — **không** composer chat · **không** POST
- Empty: «Chưa có nhật ký» khi thiếu id / GET fail / 0 derive · **cấm** demo-json fallback
- Retry + «Về danh sách» trên empty/error

## API (reuse · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `maintenance/work-orders/{id}` | **Primary** — header + derive timeline |
| GET | `maintenance/work-orders/init-data` | Lookup status/workType labels (opt) |

Prefix: `mobile-bff/api/v1`. **Cấm** invent `api/v1/cong-viec-nhat-ky` · `…/logs` · `…/progress-history` · ERP.* · POST trên slug.

> Live: không `GET …/logs`. P1 = client derive (cùng `deriveTimelineRows` / peer `mnt-log`). History API = GAP → SA (không Step 4b ở analy).

### Derive timeline P1

| Order | Condition | Row title (VN) | At |
|-------|-----------|----------------|----|
| 1 | always | Tạo công việc | `CreatedAt` |
| 2 | `DueAt` set | Hạn: {fmt} | `DueAt` |
| 3 | `Description` non-empty | Mô tả: {Description} | `CreatedAt` |
| 4 | `%`>0 hoặc status in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| 5 | `Note` non-empty | {Note} | `UpdatedAt` |
| 6 | status `done` | Hoàn thành | `UpdatedAt` |

Sort default **newest-first**.

## Out of scope (this slug)

- List WO (`cong-viec`) · progress write · chat · estimate — siblings
- Typed CRUD / Kind A–G / erp-form-context · Excel/export
- Overwrite peer `mnt-log` / `web-rmms-mnt-log`
- Camera / GPS / map trên nhật ký
- Fake / demo-json timeline rows

## Siblings (cite · cấm start trong task analy)

| feature | action |
|---------|--------|
| `cong-viec` | parent list |
| `cong-viec-detail` | card press |
| `cong-viec-tien-do` | act.progress |
| `cong-viec-trao-doi` | act.chat |
| `uoc-luong` | estimate |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T00:19:58.558Z` |
