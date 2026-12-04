# SA — Solution discovery — toi-gop-y-moi (mobile sheet create)

| | |
|--|--|
| Feature | `toi-gop-y-moi` |
| Title | [Mobile] Gửi góp ý — sheet create |
| Role | `sa` · `/agent-sa-mobile` |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | `mobile` · **cấm** mfeStdUrl · **cấm** ERP.* |
| Status | **confirmed** (autoApprove ON) |
| taskId | `task_65e661db` |
| prior | data_analy · po · design = **confirmed** |
| contentHashPrior | `sha256:tgym-control-20261119a` |
| bffContentHash | `sha256:tgym-bff-20261119a` |
| solution_confirm | **approve** |
| writtenAt | `2026-11-19T19:40:00.000Z` |

## 1. Goal

Native **FEEDBACK-FORM** (iOS + Android): sheet create góp ý — `screenName` + `body` required · ảnh 0–10 optional · pin marks soft · commit `app-feedback` → POST create → optional marks.  
Success toast «Đã gửi góp ý» → replace detail `toi-gop-y-detail/:id` (fallback list `toi-gop-y`).  
**Không** typed CRUD / filter / export / GPS pin / require image · **không** overwrite peer `feedback` P1.

## 2. Architecture (same BFF)

| Layer | Repo | Responsibility |
|-------|------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | FEEDBACK-FORM · validate · upload · pin · leave confirm · toast |
| Client | `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` | auth · files · create · marks |
| BFF | `Linm.RMMS.Mobile.Bff` | catch-all proxy + FileService · **không** FeedbackController riêng |
| Domain | `Linm.RMMS.WebService` · Integration `AppFeedbacksController` · FileService · Incident marks | live · Step 4b **không** ở SA |
| Entity | `rmms_app_feedbacks` + attachments + image-marks | schema live Signed |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · Domains/Master · DbContext trên BFF · bind web `mfeStdUrl` · dedicated Mobile.Bff FeedbackController.

## 3. API contract (this slug only)

| Action | Method | Path (after `{BffPrefix}`) | Notes |
|--------|--------|----------------------------|-------|
| Upload init | POST | `files/init` | reuse `mobile-bff-file` |
| Upload PUT | PUT | `files/{id}/object` | staged binary |
| Commit | POST | `files/commit` | `{ uploadId, entityType: "app-feedback" }` → `attachmentId` |
| Create | POST | `integration/feedbacks` | `{ screenName, body, mediaIds }` |
| Pin marks | POST | `incident/image-marks` | optional · soft-fail · **không** rollback create |
| Toast / leave / validate | — | — | local UI |
| Back | — | — | local nav → `toi-gop-y` |

**OUT this slug:** GET list/detail · POST status · PUT/DELETE · invent feedback paths · require image.

### DTO — POST `integration/feedbacks`

| Field | Required | Notes |
|-------|----------|-------|
| `screenName` | yes | trim · max 256 · BE phone path → pending + profile sender · category `de-xuat` |
| `body` | yes | trim · max 4000 |
| `mediaIds` | no | Guid[] từ commit · `[]` OK |
| `senderName` / `role` / `category` / `status` / `userId` / `submittedAt` | — | BE fill · **cấm** client invent admin |

### DTO — POST `files/commit`

| Field | Required | Notes |
|-------|----------|-------|
| `uploadId` | yes | staged |
| `entityType` | yes | **`app-feedback`** only |
| Response `attachmentId` | yes | thiếu → fail hard (trước create) |

### DTO — POST `incident/image-marks` (optional)

| Field | Required | Notes |
|-------|----------|-------|
| `photoId` | yes | = `attachmentId` |
| `replaceKind` | yes | `Pin` |
| `marks[]` | yes | `{ kind: Pin, tapNx, tapNy }` |
| Fail | soft | toast pinFail · keep created feedback |

### Write sequence (hard order)

1. Client validate screenName + body (trim · max) · images ≤ 10  
2. For each local image: init → PUT → commit → collect `attachmentId`  
3. POST `integration/feedbacks` `{ screenName, body, mediaIds }`  
4. If pins: POST `incident/image-marks` per photo · soft-fail  
5. Toast success → navigate detail `id` (else list)  
6. On create fail: toast error · stay form · **không** orphan invent cleanup API

## 4. Screens / zones → native

| Zone id | Native kit (design) | Behavior |
|---------|---------------------|----------|
| S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM | TopBar · LinmTextField · LinmTextArea · LinmImageUpload · pin overlay · LinmPrimaryButton · Confirm · LinmToast | dual kit iOS+Android |
| pageTitle | TopBar | «Gửi góp ý» |
| screenName | LinmTextField | required · max 256 |
| body | LinmTextArea | required · max 4000 |
| images | LinmImageUpload | optional 0–10 · purpose `app-feedback` |
| pins | Tap overlay | optional · on image only · **không** map/GPS |
| btnSend | LinmPrimaryButton | busy lock · commit→create→marks |
| toastOk / pinFail | LinmToast | success / soft |
| leaveModal | Confirm (kit) | dirty discard · **cấm** raw UIAlert |

Prototype (path only):  
`specs/toi-gop-y-moi/ui/prototype/ios/index.html` · `…/android/index.html` · real_view_parity=v1.

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Offline submit | **OUT** — require online for commit/create · no offline queue invent |
| Draft | in-memory / local form state only · dirty leave confirm · **không** persist invent store |
| GPS / map pin | **OUT** — pin = tapNx/tapNy trên ảnh · §D map none |
| Auth | Bearer via ApiClient · 401 → app auth flow · **không** invent login UI |
| Peer | `feedback` P1 Me sheet — **cấm** overwrite shared modules |

## 6. Gaps → TL tasks (ids)

| Id | Scope | Notes |
|----|-------|-------|
| MOB-TGYM-SCR | Screen shell | FEEDBACK-FORM dual · TopBar · leave confirm |
| MOB-TGYM-VAL | Validate | screenName/body required · max · images ≤10 |
| MOB-TGYM-FILE | Upload | init/PUT/commit · entityType `app-feedback` · mediaIds |
| MOB-TGYM-POST | Create | POST integration/feedbacks · busy · error stay |
| MOB-TGYM-PIN | Pin soft | marks after create · soft toast |
| MOB-TGYM-NAV | Nav | back → list · success → detail/:id |
| MOB-TGYM-PEER | Guard | không overwrite peer `feedback` |
| DEP-LIST | Sibling | `toi-gop-y` CTA entry |
| DEP-DETAIL | Sibling | success target `toi-gop-y-detail` |

**Step 4b / migration:** **không** ở SA · schema live.

## 7. Risks / non-goals

- Soft pin fail ≠ create fail — UX phải tách toast  
- Commit fail trước create → không POST feedbacks  
- **Cấm** invent cleanup orphan attachments API  
- Siblings list/detail OUT · peer feedback OUT overwrite  
- E2E: queued QA only · **cấm** e2e/start:std ở SA

## 8. Confirm gate

| Field | Value |
|-------|-------|
| autoApprove | ON |
| solution_confirm | **approve** |
| next | `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` · QA e2e queued |
| open questions | none |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-sa-20261119a |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
