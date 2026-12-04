# Context — tuan-duong-lich-su (mobile · `/tuan-duong/lich-su`)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| title | Nhật ký tuần đường |
| packKind | `list` |
| changeScope | `new_page` (native BY-URL · web `HistoryPage` SSOT) |
| demo | **N/A** · zones `sc-patrol-history` / `history-*` |
| parent | `tuan-duong` quick history |
| peer | `patrol-history` — **cite only · cấm overwrite** |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileA/HistoryPage.tsx` |
| webRoute | `/tuan-duong/lich-su` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · list |
| urlMap | `URL-MAP.md` · `HistoryPage` · live API = `GET /patrol/check-ins` (**≠** stale `sessions` row) |

## UI

Large title **Nhật ký tuần đường** · search · filter sheet (status + from/to · scope `patrol-journal`) · chip · journal group theo ngày → ca → điểm · toolbar **In** (official print) · hàng ca → `/tuan-duong/:sessionId`.

## API

`GET mobile-bff/api/v1/patrol/check-ins` · `patrolType=Tuần đường` · search/status/from/to · sort=asc · multi-page · **cấm** invent endpoint · **cấm ERP.***

## Out of scope (this slug)

- Typed CRUD / FilterBar Kind A–G Excel export  
- `tuan-kiem` history title/path (menuMode inspect = peer)  
- POST/PUT check-in · mở ca · kết ca  
- Overwrite peer `patrol-history` / `patrol-history-detail` packs  

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T11:10:36.922Z` |
