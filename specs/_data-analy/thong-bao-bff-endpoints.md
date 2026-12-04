# BFF endpoints — thong-bao (list · Thông báo)

| | |
|---|---|
| feature | `thong-bao` |
| bff | `Linm.RMMS.Mobile.Bff` · `NotificationInboxMobileController` |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · Notification · `NotificationInboxController` |
| source | URL-MAP `/thong-bao` · `OpsInboxPage` · live `[Route("api/v1/notification/inbox")]` |
| **cấm** | invent `api/v1/ops` · ERP.* · app `:5101` · DbContext trên BFF · bind `mfeStdUrl` · overwrite peer `ops-*` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Dedicated | `NotificationInboxMobileController` · `Route("…/notification/inbox")` | Có — forward query/body |
| Domain API | Notification · `NotificationInboxController` | **Không** — proxy rewrite |
| Web BFF | `web-bff/api/v1/notification/inbox` | web only · mobile = `mobile-bff` |

## Table — `OP-02` · this slug only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load list | GET | `notification/inbox?page=1&pageSize=50` | `NotificationInboxMobileController.List` | `GetList` | live + web | **không** filter UI |
| Mark read | POST | `notification/inbox/{id}/mark-read` | `MarkRead` | `MarkRead` | unread row tap `OP-03` | read row disabled |
| Reload | GET | same list | — | — | header reload | refetch |
| Guest CTA | — | — | — | local nav | → `trang-chu` | **không** API |
| Back | — | — | — | local nav | shell / home | **không** API |
| Overview badge | GET | `notification/overview` | overview ctrl | overview | **OUT** this slug · parent `trang-chu` | — |

## Query (list)

| Param | Web list | Native list | Notes |
|-------|----------|-------------|-------|
| `page` | `1` | `1` | web hardcode |
| `pageSize` | `50` | `50` | web hardcode |
| `search` · `status` · `priority` · `type` · `unreadOnly` · `direction` · `orgUnitCode` | **không** | **OUT UI** | BE supports · **cấm invent** (**GAP-F-TB-01**) |

## DTO bind (list row — `NotificationDto` / page)

| Field | List UI | Notes |
|-------|---------|-------|
| `Id` | key + mark-read | Guid string |
| `Title` | row title | required |
| `IsUnread` | badge + enable tap | unread style |
| `Priority` | chip optional | ẩn nếu empty |
| `Type` | chip optional | ẩn nếu empty |
| `SentAt` / `CreatedAt` | datetime | ICT · prefer sentAt |
| `Body` / `LinkRef` / `Reply` / `Summary` / `Org*` / `Code` / `Status` | **OUT** list UI | DTO only · no detail P1 |
| `Recipient` / `Sender` / `Channel` / `DocumentNumber` | **OUT** list UI | DTO only |

## Có trên domain — **không** thuộc slug list UI

| Method | Path | Ghi |
|--------|------|-----|
| GET | `notification/inbox/{id}` | **OUT** — no detail P1 |
| POST / PUT / DELETE | `notification/inbox` · `…/{id}` | admin/web Kind B — **OUT** |
| POST | `notification/inbox/mark-all-read` | **OUT** web phone (**GAP-F-TB-02**) |
| GET | `notification/overview` | parent Home / Me badge |
| SignalR `OpsHub` | — | P2 DEFER |

## Verify live

| Check | Result |
|-------|--------|
| `NotificationInboxController` | **Live** · `api/v1/notification/inbox` |
| Mobile.Bff | `NotificationInboxMobileController` · Order=-1 forward |
| GetList query | search/status/priority/type/unreadOnly/direction/orgUnitCode/page/pageSize |
| MarkRead | `POST …/{id}/mark-read` |
| DOMAIN-MAP | Notification · **cấm** ERP.* / Domains/Master |
| URL-MAP | `/thong-bao` · list · `GET /notification/inbox` |
| Peer `ops` | same API · **không** overwrite artifacts |

## Step 4b

**Không** chạy ở role data_analy. Schema live · list + mark-read Signed.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T09:52:18.000Z |
| versionGate | ok |
| contentHash | sha256:thong-bao-analy-20261119 |
| bffContentHash | sha256:thong-bao-bff-20261119 |
| taskId | `task_bc71b6e4` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
