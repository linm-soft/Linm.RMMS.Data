# Context — cong-viec (mobile · Danh sách công việc)

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| title | [Mobile] Danh sách công việc |
| packKind | `list` |
| changeScope | `new_page` (native greenfield · web `WorkListPage` SSOT) |
| demo | **N/A** · zones `GV-W` / `WORK-L` |
| parent | shell tab Work · Home tile «Công việc» · back → `trang-chu` |
| domain | Maintenance · WorkOrder — cite peer `mnt-list.md` · `web-rmms-work.md` · CTX web `maintenance.md` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Maintenance — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/maintenance/work-orders` |
| webPage | `WorkListPage.tsx` · route `/cong-viec` · product `/work` |
| peer | `mnt-list` · `web-rmms-work` — **cite only · cấm overwrite** |

## UI

List công việc bảo trì (native dual · BY-URL `/cong-viec`):

- LargeTitle «Danh sách công việc» · trailing **Lọc** → filter sheet (route · from/to · Hôm nay/Áp dụng)
- ManagerFilterBand / orgBand · search «Tìm kiếm công việc…» (debounce → GET search)
- Hub row **Giao việc xử lý** (qlHat) → `/van-de` hoặc `?mode=assign` embed
- Rich cards `WORK-L`: title/code · org · assign/due/route/incident · status · peer icons
- Filter persist `sessionStorage` key `rmms.work.listFilter` · default from/to = today ICT

## API (reuse · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `maintenance/work-orders` | List + search/route/from/to/group/incidentId/status/overdue |
| GET | `integration/road-routes/search` | Filter route select |
| GET | `maintenance/work-orders/init-data` | Lookup status/workType (opt) |

Prefix: `mobile-bff/api/v1`. **Cấm** invent `api/v1/cong-viec` · ERP.* · Excel/export · POST progress/comments trên slug list.

## Out of scope (this slug)

- Detail / progress / log / chat / estimate — siblings enqueue (`cong-viec-*` · `uoc-luong`)
- AssignForm body DoD — in-slug `?mode=assign` · **không** primary list DoD
- Typed CRUD / Kind A–G / erp-form-context · overwrite peer `mnt-list` / `web-rmms-work`
- Fake / demo-json list rows

## Siblings (pending_confirm · cấm start trong task list)

| feature | action |
|---------|--------|
| `cong-viec-detail` | card press |
| `cong-viec-tien-do` | act.progress |
| `cong-viec-nhat-ky` | act.log (done) |
| `cong-viec-trao-doi` | act.chat |
| `uoc-luong` | hub+/act.estimate |
| `van-de` | hub (!incidentId) |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T22:04:57.563Z` |
