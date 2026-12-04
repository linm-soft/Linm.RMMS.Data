# BFF endpoints — toi-gop-y-detail (sheet · Chi tiết góp ý)

| | |
|---|---|
| feature | `toi-gop-y-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all proxy + FileService |
| prefix | `mobile-bff/api/v1` |
| downstream | Integration `AppFeedbacksController` · FileService · Incident image-marks |
| source | BY-URL `/toi/gop-y/:id` · `FeedbackDetailPage` · `feedback/endpoint.ts` · live `[Route("api/v1/integration/feedbacks")]` |
| **cấm** | invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · app `:5101` · DbContext trên BFF · bind `mfeStdUrl` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | Integration · Files · Incident marks | **Không** — proxy rewrite |
| Dedicated FeedbackController trên Mobile.Bff | **không** | **cấm invent** |
| Web BFF | `web-bff/api/v1/…` | web only · mobile = `mobile-bff` |

## Table — `FEEDBACK-DETAIL` · this slug only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load detail | GET | `integration/feedbacks/{id}` | proxy | `AppFeedbacksController.GetById` | `feedbackEndpoint.get` | **CLOSED** · URL-MAP thiếu path id |
| Resolve upload→attach | POST | `files/commit` | FileService | `{uploadId, entityType:app-feedback}` | `loadFeedbackImage` / reply | reuse |
| Read image blob | GET | `files/{id}/object` | FileService | attachment object | uploadApi.getObject | reuse `mobile-bff-file` |
| Load pins | GET | `incident/image-marks?photoId=` | proxy | Incident marks | `listImageMarks` · soft empty | **CLOSED** |
| Change status / confirm / reply | POST | `integration/feedbacks/{id}/status` | proxy | `ChangeStatus` | `changeStatus` · admin only UI | **CLOSED** · URL-MAP thiếu |
| Copy / timeline toggle / leave | — | — | — | local UI | controlHint | **không** API |
| Back | — | — | — | local nav | `toi-gop-y` | **không** API |
| List / create | — | — | — | — | siblings | **OUT** this slug |

## DTO bind

### GET `integration/feedbacks/{id}` (read)

| Field | Wire | UI |
|-------|------|-----|
| `id` | yes | route / key |
| `code` | yes | optional meta |
| `screenName` / `body` | yes | read blocks |
| `mediaIds[]` | yes | images + pins |
| `senderName` / `submittedAt` / `status` | yes | meta + badge |
| `ticketName` / `ticketId` / `nextTicketId` / `ticketDueOn` / `confirmNote` | yes | ticket block |
| `timeline[]` `{at,status}` | yes | timeline |
| `replyBody` / `replyMediaIds[]` / `replyAt` | yes | reply block |

### POST `integration/feedbacks/{id}/status` body (web wire)

| Field | Wire | When | Notes |
|-------|------|------|-------|
| `status` | yes | always | `confirmed` · `doing` · `done` · `rejected` |
| `replyBody` | yes (string) | done | required trim khi done · web `body` → `replyBody` |
| `replyMediaIds` | yes (array) | done | từ commit · có thể `[]` |
| `ticketName` | yes | confirmed | required trim · max 128 UI |
| `ticketDueOn` | optional | confirmed | date → `YYYY-MM-DDT00:00:00Z` |
| `confirmNote` | optional | confirmed | trim · max 4000 |

### POST `files/commit` (resolve / reply)

| Field | Wire | Notes |
|-------|------|-------|
| `uploadId` | yes | staged or resolve media id |
| `entityType` | yes | `app-feedback` |
| Response | `attachmentId` | thiếu → fail |

## Có trên domain — **không** thuộc slug detail (hoặc OUT UI)

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/feedbacks` | sibling `toi-gop-y` |
| POST | `integration/feedbacks` | sibling `toi-gop-y-moi` |
| PUT/DELETE | `integration/feedbacks/{id}` | web Kind B — **OUT** mobile detail UI |
| POST | `incident/image-marks` (write Pin) | sibling moi create — detail = **GET** only |
| Stale alias | `api/v1/nhan-dan/gop-ys` | **không** live · **cấm bind** |

## Verify live

| Check | Result |
|-------|--------|
| `GetById` | **Live** · `GET api/v1/integration/feedbacks/{id}` |
| `ChangeStatus` | **Live** · `POST …/{id}/status` |
| File commit / object | **Live** FileService · entityType `app-feedback` |
| Image-marks GET | **Live** Incident · `?photoId=` |
| Mobile.Bff dedicated FeedbackController | **không** — catch-all |
| DOMAIN-MAP | Integration · Files · Incident · **cấm** ERP.* / Domains/Master |
| URL-MAP | `/toi/gop-y/:id` · sheet · **doc GAP** thiếu id/status paths |

## Step 4b

**Không** chạy ở role data_analy. Schema live · status path Signed.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:20:56.000Z |
| versionGate | ok |
| contentHash | sha256:tgyd-bff-20261119a |
| bffContentHash | sha256:tgyd-bff-20261119a |
| taskId | `task_c032ddbd` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
