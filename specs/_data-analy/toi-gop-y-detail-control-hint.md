# Control hint — toi-gop-y-detail (sheet · `/toi/gop-y/:id`)

| | |
|---|---|
| feature | `toi-gop-y-detail` |
| title | Chi tiết góp ý |
| kind | `sheet` |
| packKind đề xuất | `sheet` (read detail + admin status/reply · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `FeedbackDetailPage` SSOT) |
| status | **done** |
| taskId | `task_c032ddbd` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `FEEDBACK-DETAIL` |
| ctx | **MISSING** `docs/context/features/toi-gop-y-detail.md` — cite web + URL-MAP + live API · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackDetailPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/gop-y/:id` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `FeedbackDetailPage` · **GAP:** URL-MAP thiếu `GET …/{id}` + `POST …/{id}/status` — cite live controller |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T14:20:56.000Z` |
| thisAction | **Sheet chi tiết góp ý** only · GET by id · media+pin read · admin status/confirm/reply/copy · back → list |
| parent | `toi-gop-y` row tap — **không** gộp list/create/shell |
| peer | slug `feedback` (P1 sheet Me) — **không** overwrite `feedback-*` |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · mfeStdUrl · gộp list/moi · watermark · nhầm `citizen` · ship mock GET/status · invent export/filter/search · PUT/DELETE trên slug · admin chrome cho non-Linm session.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-gop-y-detail-bff-endpoints.md`](toi-gop-y-detail-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-gop-y-detail-real-data.md`](toi-gop-y-detail-real-data.md) | 6b bind §A–§F |
| [`toi-gop-y-detail-action-tree.md`](toi-gop-y-detail-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `FEEDBACK-DETAIL` | 1 surface scroll detail |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | **cấm** invent |
| — | Toolbar export | `export: none` | **cấm** invent |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX cite + Integration live) | Surface |
|----|------------------------|-----------------------------------|---------|
| GAP-MOB-TGYD-NAV-01 | `toi-gop-y` row → `/toi/gop-y/:id` · moi success replace | Push sheet · back → `toi-gop-y` | parent · sheet |
| GAP-MOB-TGYD-SCR-01 | Web `FEEDBACK-DETAIL` · `data-phone-frame=430` | Dual Design pack + reviewUrl | screen |
| GAP-MOB-TGYD-GET-01 | Web `feedbackEndpoint.get` | GET `integration/feedbacks/{id}` · error «Không tải được góp ý.» | load |
| GAP-MOB-TGYD-MEDIA-01 | `files/commit` resolve + `files/{id}/object` + marks GET | Reuse FileService + `GET incident/image-marks?photoId=` · pin read-only | media |
| GAP-MOB-TGYD-ADMIN-01 | `isLinmSoftSession` admin chrome | Copy · reject · status next · confirm ticket · reply+ảnh | admin |
| GAP-MOB-TGYD-STATUS-01 | `POST …/{id}/status` | Live `ChangeStatus` · confirmed/doing/done/rejected | CTA |
| GAP-MOB-TGYD-PEER-01 | peer `feedback` P1 Me | Slug = BY-URL `/toi/gop-y/:id` · **cấm** overwrite `feedback-*` | peer |
| GAP-MOB-TGYD-URLMAP-01 | URL-MAP API cột thiếu id/status | Cite live page+controller · PO/SA align URL-MAP | docs |

**Không** đổi (OUT): list filter · create form · PUT/DELETE feedbacks · shell `toi` · citizen · export.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | pin read-only · **không** GPS |
| Camera / gallery | admin reply only | reply images optional 0–10 · purpose `app-feedback` |
| Offline | yes | GET/status fail → error copy · **cấm** fake 200 |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| File | yes | read media · commit resolve · reply upload |
| token | Keychain / Encrypted | Bearer · admin = Linm Soft session gate (web `isLinmSoftSession`) |

## UI control — như thế nào

Màn `FEEDBACK-DETAIL` = read fields + media/pin + ticket/timeline + reply block · admin CTAs. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | TopBar / LargeTitle | `LinmTopBar` / `LinmLargeTitle` | «Chi tiết góp ý» |
| navBack | BackButton | `LinmTopBar` leading | → `toi-gop-y` |
| detailError | Text error | error text | «Không tải được góp ý.» / statusFail |
| screenName | Text read | secondary / body | label «Màn hình/tính năng» · empty `—` |
| body | Text read | body | label «Nội dung» · empty `—` |
| images | Image gallery + pin | image + pin overlay read | hide nếu mediaIds=[] · miss «Không tải được ảnh đính kèm.» |
| senderName | Text meta | secondary | «Người gửi» · empty `—` |
| submittedAt | Text datetime | secondary | ICT · empty `—` |
| status | Badge | `LinmBadge` | statusLabel |
| ticket* | Text / date | secondary | ẩn nếu !ticketId |
| timelineToggle | Button ghost | ghost | «Xem timeline» / «Ẩn timeline» |
| timeline | Timeline list | list meta | status + at · empty «Chưa có mốc trên ticket.» |
| replyBlock | Text + images | body / gallery | ẩn nếu !replyBody && replyMediaIds=[] |
| btnCopy | Button ghost | ghost | admin · «Copy» · toast copied/copyFail |
| btnReject | Button ghost | ghost | admin · canReject · label status.rejected |
| btnNext | PrimaryButton | `LinmPrimaryButton` | admin · actionLabel · confirmed → mở confirm form |
| confirmForm | TextField/Date/TextArea | kit fields | ticketName* · nextTicketId RO · ticketDue · confirmNote |
| btnReplyOpen | PrimaryButton | `LinmPrimaryButton` | admin · upcoming done / done thiếu reply |
| replyForm | TextArea + ImageUpload | kit | replyText* · reply images optional · «Gửi phản hồi» |

## Fields (`FEEDBACK-DETAIL` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Chi tiết góp ý | TopBar title | * | lookup `detailTitle` | — |
| screenName | Màn hình/tính năng | Text read | * | GET | empty `—` |
| body | Nội dung | Text read | * | GET | empty `—` |
| images | Hình ảnh đính kèm | Image+pin | | GET mediaIds + files + marks | hide empty |
| senderName | Người gửi | Text meta | | GET | — |
| submittedAt | (datetime) | Text datetime | * | GET | ICT |
| status | (badge) | Badge | * | GET | lookup status.* |
| ticketName | Ticket / Tên ticket | Text | | GET | block nếu ticketId |
| ticketId | (số ticket) | Text | | GET | — |
| ticketDueOn | Dự kiến hoàn thành | Text date | | GET | date-only ICT |
| confirmNote | Ghi chú | Text | | GET | optional |
| timeline | (mốc) | Timeline | | GET timeline[] | toggle |
| replyBody | Phản hồi | Text | | GET | optional |
| replyAt | (datetime) | Text datetime | | GET | — |
| replyMediaIds | (ảnh phản hồi) | Image | | GET + files | — |
| btnCopy | Copy | Button ghost | | admin local clipboard | toast |
| btnReject | Loại bỏ | Button ghost | | POST status=rejected | canReject |
| ticketNameIn | Tên ticket | TextField | * (confirm) | write confirmed | max 128 · default screen/body slice |
| nextTicketId | Số ticket | TextField RO | | GET nextTicketId | display |
| ticketDue | Dự kiến hoàn thành | Date | | write ticketDueOn | `YYYY-MM-DD` → `T00:00:00Z` |
| confirmNoteIn | Ghi chú | TextArea | | write confirmNote | max 4000 |
| replyText | Phản hồi | TextArea | * (done) | write replyBody | max 4000 · replyNeed |
| replyImages | Ảnh phản hồi | ImageUpload | | commit → replyMediaIds | min 0 · max 10 |
| filter / export / search / PUT / DELETE | — | **OUT** | | — | **cấm** |

## Không có trên slug `toi-gop-y-detail` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| List + status chips | sibling `toi-gop-y` |
| Create form + POST create | sibling `toi-gop-y-moi` |
| Shell `#meRoot` / profile | parent `toi` / `login-logout` |
| Peer P1 `#sc-feedback` | slug `feedback` — **không** overwrite |
| `citizen` cổng dân | ≠ góp ý hệ thống |
| Export / typed CRUD / schema editor | web detail **không** |
| Admin chrome khi không Linm Soft | web `isLinmSoftSession()===false` → read-only |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.root` `FEEDBACK-DETAIL` | detail sheet | TopBar + scroll |
| `.field` / `.block` / `.meta` | read rows | text / secondary |
| `.badge` | status | `LinmBadge` |
| `.shots` + `FeedbackMentionImage` | media+pin | image kit · pin read |
| `.btn` / `.btnGhost` | primary / ghost | `LinmPrimaryButton` / ghost |
| `.timeline` | timeline | list meta |
| `LinImageUpload` reply | upload | `LinmImageUpload` |
| toast / error | feedback | `LinmToast` / error text |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET `integration/feedbacks/{id}` · load media/marks |
| Missing id / 404/fail | «Không tải được góp ý.» · hide body |
| Non-admin | read-only · **không** copy/status/reply |
| Admin copy | clipboard screen+body · toast copied/copyFail |
| Admin reject | POST status=rejected nếu canReject |
| Admin next (≠ confirmed, ≠ done) | POST status=upcoming |
| Admin next confirmed | mở confirm form · ticketName required |
| Admin submit confirm | POST status=confirmed + ticket* |
| Admin reply / done | mở reply · replyText required · commit media · POST status=done |
| Ticket after status | nếu ticketId → có thể auto-open timeline (web) |
| Back | pop `toi-gop-y` |
| CTX missing | PO tạo `docs/context/features/toi-gop-y-detail.md` |

## UNCLEAR

**none** — web `FeedbackDetailPage` + lookupStatic + live `AppFeedbacksController` GetById/ChangeStatus chốt. URL-MAP API cột incomplete = doc GAP (không block).

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi-gop-y-detail` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `toi-gop-y-detail-bff-endpoints.md` |
| Action tree | `toi-gop-y-detail-action-tree.md` |
| Real-data | `toi-gop-y-detail-real-data.md` |
| Next | `/agent-po-mobile` |
| Open for PO | tạo CTX · AC read + admin status · ≠ `feedback` P1 · ≠ citizen · align URL-MAP id/status |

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
| contentHash | sha256:tgyd-hint-20261119a |
| sources | FeedbackDetailPage.tsx · lookupStatic.ts · feedback/endpoint.ts · URL-MAP `/toi/gop-y/:id` · AppFeedbacksController |
| taskId | `task_c032ddbd` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
