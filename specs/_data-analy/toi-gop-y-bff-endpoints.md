# BFF endpoints — toi-gop-y (list · Góp ý hệ thống)

| | |
|---|---|
| feature | `toi-gop-y` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all proxy |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · Integration · `AppFeedbacksController` |
| source | URL-MAP `/toi/gop-y` · `FeedbackListPage` · live `[Route("api/v1/integration/feedbacks")]` |
| **cấm** | invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · app `:5101` · DbContext trên BFF · bind `mfeStdUrl` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | Integration · `AppFeedbacksController` | **Không** — proxy rewrite |
| Dedicated FeedbackController trên Mobile.Bff | **không** | **cấm invent** |
| Web BFF | `web-bff/api/v1/integration/feedbacks` | web only · mobile = `mobile-bff` |

## Table — `FEEDBACK-LIST` · this slug only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load / filter list | GET | `integration/feedbacks?page=1&pageSize=50[&status=]` | proxy | `GetList` | live + web | query optional `status` · `search` **OUT UI** |
| Nav CTA mới | — | — | — | local nav | `toi-gop-y-moi` | **không** API trên list |
| Nav row detail | — | — | — | local nav | `toi-gop-y-detail` + `id` | GET by id = sibling |
| Back | — | — | — | local nav | `toi` | **không** API |
| Create / status / files | — | — | — | — | siblings | **OUT** this slug |

## Query (list)

| Param | Web list | Native list | Notes |
|-------|----------|-------------|-------|
| `page` | `1` | `1` | web hardcode |
| `pageSize` | `50` | `50` | web hardcode · BE allow 50/100/200/500 |
| `status` | chip value | chip value | omit khi «Tất cả» |
| `search` | **không** | **OUT UI** | BE supports · **cấm** invent search box (**GAP-F-TGY-02**) |

## DTO bind (list row — `AppFeedbackDto` / page)

| Field | List UI | Notes |
|-------|---------|-------|
| `Id` | key + nav | Guid string |
| `Code` | title fallback | `FB-YYYYMMDD-NNNN` |
| `ScreenName` | card title prefer | empty → code → `—` |
| `Status` | badge | pending/confirmed/doing/done/rejected (+ legacy draft/sent label nếu có) |
| `SenderName` | meta optional | — |
| `TicketName` / `TicketId` / `TicketDueOn` / `ConfirmNote` | meta optional | ẩn nếu empty |
| `SubmittedAt` | datetime | ICT display |
| `Body` / `MediaIds` / `Timeline` / `Reply*` | **OUT** list | detail |
| `Category` / `Role` / `UserId` | **OUT** list UI | DTO only |

## Có trên domain — **không** thuộc slug list

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/feedbacks/{id}` | sibling `toi-gop-y-detail` |
| POST | `integration/feedbacks` | sibling `toi-gop-y-moi` |
| POST | `integration/feedbacks/{id}/status` | sibling detail |
| POST | `files/commit` · image-marks | sibling moi/detail |
| PUT/DELETE | `integration/feedbacks/{id}` | web Kind B — **OUT** mobile list |
| Stale alias | `api/v1/nhan-dan/gop-ys` | **không** live · **cấm bind** |

## Verify live

| Check | Result |
|-------|--------|
| `AppFeedbacksController` | **Live** · `api/v1/integration/feedbacks` |
| GetList query | `search` · `status` · `page` · `pageSize` |
| Entity | `rmms_app_feedbacks` |
| Mobile.Bff dedicated | **không** — catch-all |
| DOMAIN-MAP | Integration · **cấm** ERP.* / Domains/Master |
| URL-MAP | `/toi/gop-y` · list · `GET /integration/feedbacks` |

## Step 4b

**Không** chạy ở role data_analy. Schema live · list path Signed.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:12:21.000Z |
| versionGate | ok |
| contentHash | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| bffContentHash | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| taskId | `task_8119d3d2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
