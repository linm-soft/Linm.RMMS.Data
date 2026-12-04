# Feature context — thong-bao

| | |
|---|---|
| feature | `thong-bao` |
| title | Thông báo |
| packKind | `list` |
| changeScope | `new_page` (native) |
| webRoute | `/thong-bao` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsOps/OpsInboxPage.tsx` |
| api | `GET notification/inbox?page=1&pageSize=50` · `POST notification/inbox/{id}/mark-read` |
| be | `NotificationInboxController` · DOMAIN Notification · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `notification/inbox` proxy |
| entry | shell / Home bell · guest CTA → `trang-chu` |
| peer | `ops` legacy `#sc-ops` / `/ops` — same API · **không** overwrite |
| status | po done · task `task_e7c1831a` |
| contentHashAnaly | `sha256:thong-bao-analy-20261119` |

## Purpose

Inbox thông báo chung: list thật từ BFF Notification · header **Làm mới** · tap row unread → mark-read. Không detail P1 · không filter/export/mark-all · không typed CRUD.

## OUT

- Detail `:id` / body / linkRef
- Filter chips / search · mark-all-read · create/edit/delete
- Invent `api/v1/ops` · ERP.* · mfeStdUrl · mock list SSOT
- Overwrite peer `ops-*`

## Artifacts

- `specs/_data-analy/thong-bao-control-hint.md`
- `specs/_data-analy/thong-bao-real-data.md`
- `specs/_data-analy/thong-bao-bff-endpoints.md`
- `specs/_data-analy/thong-bao-action-tree.md`
- `specs/thong-bao/STATUS.md`
- `specs/thong-bao/po/requirement.md`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T10:40:08.868Z` |
