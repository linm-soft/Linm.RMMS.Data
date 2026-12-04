# BFF endpoints — toi-gop-y-moi (sheet · Gửi góp ý)

| | |
|---|---|
| feature | `toi-gop-y-moi` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all proxy + FileService |
| prefix | `mobile-bff/api/v1` |
| downstream | Integration `AppFeedbacksController` · FileService · Incident image-marks |
| source | URL-MAP `/toi/gop-y/moi` · `FeedbackFormPage` · `feedback/endpoint.ts` · live `[Route("api/v1/integration/feedbacks")]` |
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

## Table — `FEEDBACK-FORM` · this slug only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Upload init/PUT | POST/PUT | `files/init` · `files/{id}/object` | FileService | FileService | `LinImageUpload` · purpose `app-feedback` | reuse `mobile-bff-file` |
| Commit attachment | POST | `files/commit` | FileService | commit → `attachmentId` | `feedbackEndpoint.commitFile` · body `{ uploadId, entityType: app-feedback }` | **CLOSED** |
| Create feedback | POST | `integration/feedbacks` | proxy | `AppFeedbacksController.Create` | URL-MAP · web create | phone path ScreenName |
| Pin marks (optional) | POST | `incident/image-marks` | proxy | Incident marks | `replaceImageMarks` · soft-fail | after create |
| Toast / leave / validate | — | — | — | local UI | controlHint | **không** API |
| Back | — | — | — | local nav | `toi-gop-y` | **không** API |
| List / detail / status | — | — | — | — | siblings | **OUT** this slug |

## DTO bind (create — phone path)

### POST `integration/feedbacks` body (web wire)

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `screenName` | yes | yes | trim · max 256 · BE phone path trigger |
| `body` | yes | yes | trim · max 4000 BE |
| `mediaIds` | yes (array) | no | Guid strings từ commit · có thể `[]` |
| `senderName` / `role` / `category` / `status` / `userId` / `submittedAt` | optional | — | BE fill khi ScreenName non-empty · **cấm** client invent admin |

### POST `files/commit` body

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `uploadId` | yes | yes | staged upload |
| `entityType` | yes | yes | `app-feedback` |

Response: `attachmentId` — thiếu → fail.

### POST `incident/image-marks` body (optional pin)

| Field | Wire | Required | Notes |
|-------|------|----------|-------|
| `photoId` | yes | yes | = attachmentId |
| `replaceKind` | yes | yes | `Pin` |
| `marks[]` | yes | yes | `{ kind: Pin, tapNx, tapNy }` |

Fail → soft toast · **không** rollback create.

## Có trên domain — **không** thuộc slug create

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/feedbacks` | sibling `toi-gop-y` |
| GET | `integration/feedbacks/{id}` | sibling `toi-gop-y-detail` |
| POST | `integration/feedbacks/{id}/status` | sibling detail |
| PUT/DELETE | `integration/feedbacks/{id}` | web Kind B — **OUT** mobile create |
| GET | `incident/image-marks?photoId=` | sibling detail load |
| Stale alias | `api/v1/nhan-dan/gop-ys` | **không** live · **cấm bind** |

## Verify live

| Check | Result |
|-------|--------|
| `AppFeedbacksController` POST | **Live** · `api/v1/integration/feedbacks` |
| Create phone path | ScreenName → pending + profile sender · category `de-xuat` |
| File commit | **Live** FileService · entityType `app-feedback` |
| Image-marks | **Live** Incident · Pin |
| Mobile.Bff dedicated FeedbackController | **không** — catch-all |
| DOMAIN-MAP | Integration · Files · Incident · **cấm** ERP.* / Domains/Master |
| URL-MAP | `/toi/gop-y/moi` · sheet · commit + create + marks |

## Step 4b

**Không** chạy ở role data_analy. Schema live · create path Signed.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T12:29:18.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-bff-20261119a |
| bffContentHash | sha256:tgym-bff-20261119a |
| taskId | `task_63f76500` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
