# Control hint — toi-gop-y-moi (sheet · `/toi/gop-y/moi`)

| | |
|---|---|
| feature | `toi-gop-y-moi` |
| title | Gửi góp ý |
| kind | `sheet` |
| packKind đề xuất | `sheet` (create form · screen + body + ảnh + pin · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `FeedbackFormPage` SSOT) |
| status | **done** |
| taskId | `task_63f76500` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `FEEDBACK-FORM` |
| ctx | **MISSING** `docs/context/features/toi-gop-y-moi.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackFormPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/gop-y/moi` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `FeedbackFormPage` · `POST /files/commit` · `POST /integration/feedbacks` · `POST /incident/image-marks` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T12:29:18.000Z` |
| thisAction | **Sheet gửi góp ý mới** only · validate local · upload/commit · POST create · optional pin marks · toast → detail/list |
| parent | `toi-gop-y` CTA «Gửi góp ý mới» — **không** gộp list/detail/shell |
| peer | slug `feedback` (P1 sheet Me) — **không** overwrite `feedback-*` |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · mfeStdUrl · gộp list/detail · watermark · nhầm `citizen` · ship mock create 200 · invent export/toolbar/filter · bắt buộc ảnh (web `minFiles=0`) · invent GPS trên pin.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-gop-y-moi-bff-endpoints.md`](toi-gop-y-moi-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-gop-y-moi-real-data.md`](toi-gop-y-moi-real-data.md) | 6b bind §A–§F |
| [`toi-gop-y-moi-action-tree.md`](toi-gop-y-moi-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `FEEDBACK-FORM` | 1 surface scroll form |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter |
| — | Toolbar export | `export: none` | **cấm** invent export |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX cite + Integration live) | Surface |
|----|------------------------|-----------------------------------|---------|
| GAP-MOB-TGYM-NAV-01 | `toi-gop-y` CTA → `/toi/gop-y/moi` | Push sheet · back → `toi-gop-y` | parent · sheet |
| GAP-MOB-TGYM-SCR-01 | Web `FEEDBACK-FORM` · `data-phone-frame=430` | Dual Design pack + reviewUrl | screen |
| GAP-MOB-TGYM-POST-01 | Web `feedbackEndpoint.create` | POST `integration/feedbacks` · toast «Đã gửi góp ý» · replace → detail `/:id` hoặc list | CTA |
| GAP-MOB-TGYM-FILE-01 | `LinImageUpload` purpose `app-feedback` | Reuse `mobile-bff-file` · init→PUT→`POST files/commit` `entityType=app-feedback` · mediaIds | upload |
| GAP-MOB-TGYM-PIN-01 | `FeedbackMentionImage` tap pin | Optional pin/ảnh · POST `incident/image-marks` `replaceKind=Pin` · fail soft toast | pin |
| GAP-MOB-TGYM-VAL-01 | screen + body required · ảnh optional · busy block | Local rules mirror web · **cấm** require image | field |
| GAP-MOB-TGYM-PEER-01 | peer `feedback` P1 Me | Slug này = BY-URL `/toi/gop-y/moi` · **cấm** overwrite `feedback-*` | peer |

**Không** đổi (OUT): list filter/search · detail status/ticket · PUT/DELETE feedbacks · shell `toi` rows khác · citizen gop-y.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | pin **không** cần vị trí (web SSOT) |
| Camera / gallery | yes | screenshot upload JPEG/PNG/WebP ≤10MB · max 10 · min 0 |
| Offline | yes | POST/upload fail → error copy · **cấm** fake 200 |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| File | yes | reuse FileService BFF · purpose `app-feedback` · product `rmms` |
| token | Keychain / Encrypted | Bearer · employeeId BE fill sender |

## UI control — như thế nào

Màn `FEEDBACK-FORM` = TextField screen + TextArea body + ImageUpload (+ pin overlay) + primary submit. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | TopBar / LargeTitle | `LinmTopBar` / `LinmLargeTitle` | «Gửi góp ý» |
| navBack | BackButton | `LinmTopBar` leading | → `toi-gop-y` · dirty → leave confirm (native) |
| screenName | TextField | `LinmTextField` | required · max 256 · `feedbackScreen` |
| body | TextArea | `LinmTextArea` | required · max 4000 · `feedbackBody` |
| images | ImageUpload | `LinmImageUpload` / PhotoRow | optional 0–10 · purpose `app-feedback` |
| imageHint | Text meta | secondary | lookup `imageHint` |
| pinHint | Text meta | secondary | lookup `pinHint` |
| pinOverlay | Tap pin on preview | mention pin overlay | optional · local nx/ny · **không** GPS |
| formError | Text error | error text | screenNeed / bodyNeed / imageBusy / sendFail |
| btnSend | PrimaryButton | `LinmPrimaryButton` | «Gửi góp ý» · busy «Đang gửi…» |
| toastOk | Toast | `LinmToast` | «Đã gửi góp ý» · sau POST 200 |
| toastPinFail | Toast error | `LinmToast` | «Đã gửi góp ý, chưa lưu được ghim.» · soft |
| leaveModal | Confirm | kit confirm | dirty back · stay / leave |
| back | Nav back | system | → parent `toi-gop-y` |

## Fields (`FEEDBACK-FORM` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Gửi góp ý | TopBar title | * | lookup `createTitle` | shell title |
| screenName | Màn hình/tính năng | TextField | * | local → POST `screenName` | ph `screenPh` · empty → `screenNeed` · max 256 |
| body | Nội dung | TextArea | * | local → POST `body` | ph `bodyPh` · empty → `bodyNeed` · max 4000 |
| images | Hình ảnh đính kèm | ImageUpload | | local → commit → `mediaIds` | min 0 · max 10 · ≤10MB · jpeg/png/webp |
| imageHint | Có thể gửi không kèm ảnh… | Text meta | | lookup | **cấm** bắt buộc ảnh (`imageNeed` OUT create) |
| pinHint | Chạm màn hình để pin… | Text meta | | lookup | optional pin |
| pins | (ghim) | Tap overlay | | local → POST image-marks | soft-fail sau create |
| btnSend | Gửi góp ý | PrimaryButton | * | write chain | busy `sending` |
| formError | (lỗi) | Text error | | validation / API | |
| toastOk | Đã gửi góp ý | Toast | | after create 200 | replace → detail hoặc list |

## Copy / validation (lookup `FEEDBACK_LOOKUP_STATIC`)

| Key | VN |
|-----|-----|
| createTitle | Gửi góp ý |
| screen / screenPh | Màn hình/tính năng · Màn hình hoặc tính năng cần góp ý |
| body / bodyPh | Nội dung · Mô tả việc cần sửa hoặc bổ sung |
| imageHint | Có thể gửi không kèm ảnh. JPEG/PNG/WebP, tối đa 10MB, tối đa 10 ảnh. |
| pinHint | Chạm màn hình để pin input bạn muốn mention. |
| screenNeed | Nhập màn hình hoặc tính năng. |
| bodyNeed | Nhập nội dung góp ý. |
| imageBusy | Ảnh đang tải lên. |
| send / sending | Gửi góp ý · Đang gửi… |
| sent | Đã gửi góp ý |
| sendFail | Không gửi được góp ý |
| pinFail | Đã gửi góp ý, chưa lưu được ghim. |

## Submit sequence (web SSOT · native mirror)

1. Validate screen + body · block nếu upload `uploading`/`pending`  
2. Per image: known `attachmentId` **hoặc** `POST files/commit` `{ uploadId, entityType: app-feedback }`  
3. `POST integration/feedbacks` `{ screenName, body, mediaIds }`  
4. Optional: per pin → `POST incident/image-marks` `{ photoId, replaceKind: Pin, marks:[{ kind:Pin, tapNx, tapNy }] }` · catch → soft toast pinFail  
5. Toast sent · `replace` → `/toi/gop-y/{id}` nếu có id else `/toi/gop-y`

## BE fill (phone path · `ScreenName` non-empty)

| Wire from client | BE fills |
|------------------|----------|
| `screenName` · `body` · `mediaIds` | `senderName`/`role` từ employee profile · `category=de-xuat` · `status=pending` · `submittedAt=utc` · code `FB-…` |

**Cấm** client invent admin fields (ticket / status change) trên slug create.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T12:29:18.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-control-20261119a |
| taskId | `task_63f76500` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
