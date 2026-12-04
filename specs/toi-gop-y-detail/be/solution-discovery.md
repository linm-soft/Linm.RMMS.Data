# SA — Solution discovery — toi-gop-y-detail (mobile sheet)

| | |
|--|--|
| Feature | `toi-gop-y-detail` |
| Title | [Mobile] Chi tiết góp ý — sheet detail |
| Role | `sa` · `/agent-sa-mobile` |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | `mobile` · **cấm** mfeStdUrl · **cấm** ERP.* |
| Status | **confirmed** (autoApprove ON) |
| solution_confirm | **approve** |
| taskId | `task_27ae32a4` |
| prior | data_analy · po · design = **confirmed** |
| contentHashPrior | `sha256:tgyd-hint-20261119a` · `sha256:tgyd-real-20261119a` · `sha256:tgyd-bff-20261119a` |
| design_confirm | approve · real_view_parity=v1 · DES-MOB-TGYD |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm **approve** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · ios_repo_confirm **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · android_repo_confirm **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / start:std ở SA |
| confirmedAt | `2026-11-19T14:33:00.000Z` |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · FeedbackController trên Mobile.Bff · fork DTO · ERP.* · mfeStdUrl · Write MFE/native · Step 4b / migration / e2e · gộp sibling list/moi · overwrite peer `feedback` P1 · re-scan demo (`GAP-DES-DEMO-RESCAN-01`).

## 1. Goal

Native **FEEDBACK-DETAIL** (iOS + Android): đọc góp ý by id · ảnh + pin RO · meta/badge · ticket/timeline/reply · admin confirm/reject/next + reply form.  
Back → `toi-gop-y` only. **Không** typed CRUD · filter · export · PUT/DELETE UI.

## 2. Architecture (same BFF)

| Layer | Repo | Responsibility |
|-------|------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | FEEDBACK-DETAIL · adminGate · forms · toast |
| Client | `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` | bearer · GET detail · POST status · files · marks |
| BFF | `Linm.RMMS.Mobile.Bff` | catch-all proxy + FileService · **không** FeedbackController riêng |
| Domain | `Linm.RMMS.WebService` · Integration · `AppFeedbacksController` | `api/v1/integration/feedbacks/{id}` · `…/{id}/status` |
| Files | FileService | `files/commit` · `files/{id}/object` · entityType `app-feedback` |
| Marks | Incident | `GET incident/image-marks?photoId=` · soft empty |
| Entity | `rmms_app_feedbacks` | schema live · Step 4b **không** ở SA |

**Cấm:** invent path · DbContext trên BFF · bind web `mfeStdUrl` · app `:5101`.

## 3. API contract (this slug only)

| Action | Method | Path (after `{BffPrefix}`) | Notes |
|--------|--------|----------------------------|-------|
| Load detail | GET | `integration/feedbacks/{id}` | route id · empty → error chrome |
| Confirm / reject / next / reply | POST | `integration/feedbacks/{id}/status` | admin only UI · body dưới |
| Resolve / reply attach | POST | `files/commit` | `{uploadId, entityType:app-feedback}` → `attachmentId` |
| Image blob | GET | `files/{id}/object` | mediaIds / replyMediaIds |
| Load pins | GET | `incident/image-marks?photoId=` | RO · soft empty |
| Copy / timeline toggle | — | — | local UI |
| Back | — | — | nav → `toi-gop-y` |

**OUT this slug:** GET list · POST create · PUT/DELETE · write pin · `nhan-dan/gop-ys` · invent `api/v1/feedback`.

### POST status body (web wire · bind flat)

| Field | When | Notes |
|-------|------|-------|
| `status` | always | `confirmed` · `doing` · `done` · `rejected` |
| `ticketName` | confirmed | required trim · max 128 |
| `ticketDueOn` | confirmed | optional · `YYYY-MM-DDT00:00:00Z` |
| `confirmNote` | confirmed | optional · max 4000 |
| `replyBody` | done | required trim |
| `replyMediaIds` | done | từ commit · `[]` OK · minFiles=0 max 10 |

### GET DTO bind

| Field | UI |
|-------|-----|
| `id` / `code` | route · optional meta |
| `screenName` / `body` | read · empty → `—` |
| `mediaIds[]` | images · hide empty · pin RO |
| `senderName` / `submittedAt` / `status` | meta + badge · ICT |
| `ticketName` / `ticketId` / `nextTicketId` / `ticketDueOn` / `confirmNote` | ticket block nếu có |
| `timeline[]` `{at,status}` | timeline |
| `replyBody` / `replyMediaIds[]` / `replyAt` | reply block |

URL-MAP doc GAP (thiếu `/{id}` + `/{id}/status` trên doc) — **cite live** AppFeedbacksController · **không** invent alias.

## 4. Screens / zones → native

| Zone id | Native kit (design) | Behavior |
|---------|---------------------|----------|
| DES-MOB-TGYD · FEEDBACK-DETAIL | LinmTopBar · LinmBadge · Text · Image+pin RO · LinmPrimaryButton · ghost · TextField/TextArea · LinmImageUpload · LinmToast | dual iOS+Android |
| pageTitle | TopBar | «Chi tiết góp ý» |
| screenName / body | Text read | GET |
| images | Image+pin | hide empty · pin RO |
| sender / submittedAt / status | Text / Badge | ICT |
| ticket* / timeline / reply* | Text / timeline / Image | conditional |
| btnCopy / reject / next | Button | adminGate |
| confirmForm / replyForm | fields + upload | POST status |

Prototype (path only):  
`specs/toi-gop-y-detail/ui/prototype/ios/index.html` · `…/android/index.html` · query `?fail=1` · `?offline=1` · `?admin=0` · `?admin=1&status=…`.

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Offline | **require network** load + status — empty/error chrome / toast fail · **cấm** fake 200 · **cấm** invent offline CRUD write |
| Cache | optional read-through OK · **không** stale-as-SoT sau status mutate |
| GPS | **N/A** — detail không capture location · pin RO từ marks |
| Auth | same BFF bearer · 401 → app auth flow · **cấm** raw Alert invent |
| adminGate | Linm Soft session only · non-admin **read-only** (ẩn confirm/reject/next/forms) |
| Peer | `feedback` P1 sheet — **không** overwrite |
| Privacy / store | reuse file/object pattern sibling · GAP-SA-STORE-01 cite PrivacyInfo / Play data safety khi Dev attach media reply |

## 6. Gaps / deps (handoff TL)

| Id | Type | Note |
|----|------|------|
| GAP-URLMAP-TGYD | soft | URL-MAP doc thiếu id/status — live CLOSED · TL/docs align optional |
| DEP-LIST | sibling | back → `toi-gop-y` |
| DEP-MOI | sibling | **không** gộp · create OUT this slug |
| PEER-FB | peer | `feedback` P1 — no overwrite |
| Step 4b | skip | schema live · **cấm** migration ở SA |

## 7. Dev / QA handoff (ids)

- next: `/agent-team-lead` → task breakdown  
- implement: `/agent-dev-ios` + `/agent-dev-android`  
- QA: e2eQa ON · queued `/agent-qa*` · AC-TGYD-01…24 dual  
- **Cấm** Write MFE/native trong role SA

## 8. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| reason | Design confirmed · BFF Signed · DTO/API từ data_analy · không invent API · offline/GPS chốt |
| confirmedBy | agent autoApprove · `task_27ae32a4` |
| confirmedAt | `2026-11-19T14:33:00.000Z` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-19T14:33:00.000Z` |
| versionGate | ok |
| contentHash | sha256:tgyd-sa-20261119a |
| contentHashPrior | sha256:tgyd-hint-20261119a · sha256:tgyd-real-20261119a · sha256:tgyd-bff-20261119a |
| bffContentHash | sha256:tgyd-bff-20261119a |
| taskId | `task_27ae32a4` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
