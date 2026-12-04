# PO Requirement — toi-gop-y-detail (mobile · sheet)

| | |
|---|---|
| feature | `toi-gop-y-detail` |
| title | [Mobile] [Tôi] → Góp ý hệ thống → Chi tiết góp ý |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | native dual (iOS + Android) · **cấm** mfeStdUrl / WebView |
| parent | `toi-gop-y` row tap · back only |
| siblings | `toi-gop-y` (list) · `toi-gop-y-moi` (create) — **không** gộp |
| peer | `feedback` P1 sheet Me — **không** overwrite |
| demo | **N/A** · zone web `FEEDBACK-DETAIL` |
| BFF | GET `mobile-bff/api/v1/integration/feedbacks/{id}` · POST `…/{id}/status` · files commit/object · GET `incident/image-marks?photoId=` · `AppFeedbacksController` · **cấm ERP.*** · **cấm invent** `api/v1/feedback` / `nhan-dan/gop-ys` |
| thisAction | **Sheet chi tiết góp ý** only · GET by id · media+pin read · admin copy/reject/confirm/next/reply · back → list |
| adminGate | Linm Soft session only (web `isLinmSoftSession`) · non-admin = read-only |
| CTX | `docs/context/features/toi-gop-y-detail.md` (**PO tạo**) |
| taskId | `task_76f98530` |
| prior | data_analy `confirmed` · contentHash hint `sha256:tgyd-hint-20261119a` · real `sha256:tgyd-real-20261119a` · hash skip · **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role PO |
| status | `confirmed` |

**Cấm:** invent filter/export/search · typed CRUD · PUT/DELETE · gộp list/moi/shell · overwrite `feedback-*` · ERP.* · mfeStdUrl · mock GET/status SSOT · raw Alert · watermark · citizen nhầm · admin chrome non-Linm · re-scan demo.

## 1. Goal / DoD

Staff mở chi tiết từ list `toi-gop-y` → sheet đọc góp ý thật (GET by id) · xem media/pin · ticket/timeline/reply nếu có · admin Linm Soft đổi status (confirm/reject/next/done+reply) · back về list · dual kit iOS/Android.

**DoD (PASS khi):**
1. Screen `/toi/gop-y/:id` · zone `FEEDBACK-DETAIL` · TopBar «Chi tiết góp ý» · scroll read + admin forms · `data-phone-frame=430`.
2. Appear → GET `integration/feedbacks/{id}` · Bearer · load media (`files/*`) + marks · **không** mock SSOT.
3. Missing id / 404/fail → «Không tải được góp ý.» · hide body · **cấm** fake 200.
4. Bind: screenName · body · images(+pin) · senderName · submittedAt ICT · status badge · ticket* (nếu ticketId) · timeline toggle · reply* (nếu có) · empty `—`.
5. Non-admin → read-only · **không** Copy / Loại bỏ / next / confirm / reply.
6. Admin: Copy clipboard screen+body · toast copied/copyFail · reject nếu canReject · next/confirm/reply theo lifecycle §E · POST status · busy disable · fail «Không đổi được trạng thái».
7. Confirm: ticketName* (max 128) · nextTicketId RO · ticketDue `YYYY-MM-DD`→`T00:00:00Z` · confirmNote max 4000 · POST `confirmed`.
8. Reply/done: replyText* max 4000 · reply images optional 0–10 purpose `app-feedback` · commit → `replyMediaIds` · POST `done`.
9. Back → `toi-gop-y` · **0** list/create/PUT/DELETE trên slug · **≠** peer `feedback` P1 · **≠** citizen.
10. Dual iOS 6.9" + Android emulator · cùng copy/bind/kit · **cấm** raw Alert.
11. CTX `docs/context/features/toi-gop-y-detail.md` tồn tại · URL-MAP id/status = doc GAP (không block DoD).

## 2. Screens / zones

| Screen id | Route | Zone | Chrome |
|-----------|-------|------|--------|
| `FEEDBACK-DETAIL` | `/toi/gop-y/:id` | `data-zone=FEEDBACK-DETAIL` · `data-phone-frame=430` | TopBar · scroll read · admin CTAs/forms · system back |

### Layout (1 surface · `tabs: none` · `filter: none` · `export: none`)

1. **Nav** — TopBar «Chi tiết góp ý» · back → `toi-gop-y`
2. **Error** `detailError` — «Không tải được góp ý.» (fail/missing)
3. **Read** — screenName · body · images(+pin) · sender · submittedAt · status badge
4. **Ticket** — ticketName/Id/Due/confirmNote · timeline toggle (nếu ticketId)
5. **Reply block** — replyBody · replyAt · replyMedia (nếu có)
6. **Admin bar** — Copy · Loại bỏ · Primary next/action (Linm Soft only)
7. **confirmForm** — ticketName* · nextTicketId RO · ticketDue · confirmNote · submit
8. **replyForm** — replyText* · replyImages 0–10 · «Gửi phản hồi»

### Field inventory (controlHint)

| id | VN | controlHint | Required | Source |
|----|----|-------------|----------|--------|
| pageTitle | Chi tiết góp ý | TopBar title | * | lookup `detailTitle` |
| navBack | (back) | BackButton | * | → `toi-gop-y` |
| detailError | Không tải được góp ý. | Text error | * | GET fail |
| screenName | Màn hình/tính năng | Text read | * | GET · empty `—` |
| body | Nội dung | Text read | * | GET · empty `—` |
| images | Hình ảnh đính kèm | Image+pin | | mediaIds + files + marks · hide empty · miss soft |
| senderName | Người gửi | Text meta | | GET · empty `—` |
| submittedAt | (datetime) | Text datetime | * | GET · ICT · empty `—` |
| status | (badge) | Badge | * | statusLabel |
| ticketName / ticketId / ticketDueOn / confirmNote | Ticket… | Text / date | | GET · block nếu ticketId |
| timelineToggle | Xem/Ẩn timeline | Button ghost | | local |
| timeline | (mốc) | Timeline | | timeline[] · empty «Chưa có mốc trên ticket.» |
| replyBody / replyAt / replyMediaIds | Phản hồi… | Text / Image | | GET · ẩn empty |
| btnCopy | Copy | Button ghost | | admin clipboard |
| btnReject | Loại bỏ | Button ghost | | admin · canReject · POST rejected |
| btnNext | (actionLabel) | PrimaryButton | | admin · next status / open form |
| ticketNameIn | Tên ticket | TextField | * (confirm) | write `ticketName` · max 128 |
| nextTicketId | Số ticket | TextField RO | | GET nextTicketId |
| ticketDue | Dự kiến hoàn thành | Date | | write `ticketDueOn` |
| confirmNoteIn | Ghi chú | TextArea | | write `confirmNote` · max 4000 |
| replyText | Phản hồi | TextArea | * (done) | write `replyBody` · max 4000 |
| replyImages | Ảnh phản hồi | ImageUpload | | commit → `replyMediaIds` · 0–10 |
| filter / export / search / PUT / DELETE | — | **OUT** | | **cấm** |

## 3. Action tree (1 action = 1 feature)

```
toi-gop-y                        ← parent list · row tap · không implement turn này
└── toi-gop-y-detail             ← THIS · sheet · FEEDBACK-DETAIL
    ├── back → toi-gop-y         ← chrome · không enqueue
    ├── load detail              ← GET by id · in-page
    ├── load media + pins        ← files + marks · in-page
    ├── timeline toggle          ← local · không enqueue
    ├── copy (admin)             ← clipboard · không enqueue
    ├── reject (admin)           ← POST rejected · không enqueue
    ├── confirm (admin)          ← form + POST confirmed · không enqueue
    ├── next doing (admin)       ← POST doing · không enqueue
    ├── reply / done (admin)     ← commit + POST done · không enqueue
    └── (OUT) list / create / PUT/DELETE / export
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `toi-gop-y-detail` | Sheet GET + admin status/reply | sheet | **this** `task_76f98530` |
| `toi-gop-y` | parent list | list | **không** |
| `toi-gop-y-moi` | create | sheet | **không** |
| `feedback` | peer P1 sheet | sheet | **không** · **cấm** overwrite |
| `mobile-bff-file` | file reuse | kit | **không** |

## 4. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TGYD-01 Open | Login · list row id | Open `/toi/gop-y/:id` | TopBar + GET by id · loading |
| AC-TGYD-02 Bind | GET 200 | Load OK | Fields/badge/media · **không** mock |
| AC-TGYD-03 Empty fields | screen/body empty | Render | `—` |
| AC-TGYD-04 Media hide | mediaIds=[] | Render | Ẩn gallery |
| AC-TGYD-05 Media miss | object fail | Soft | «Không tải được ảnh đính kèm.» |
| AC-TGYD-06 Pin | marks GET | Show image | Pin read-only · **không** GPS edit |
| AC-TGYD-07 Fail | 404/net | Fail GET | «Không tải được góp ý.» · hide body |
| AC-TGYD-08 Non-admin | !Linm Soft | View | Read-only · **không** admin CTAs |
| AC-TGYD-09 Copy | Admin · tap Copy | Clipboard | toast copied / copyFail |
| AC-TGYD-10 Reject | Admin · canReject | Tap Loại bỏ | POST rejected · refresh · busy |
| AC-TGYD-11 Confirm open | status pending/sent | Tap next | Mở confirmForm · ticketName* |
| AC-TGYD-12 Confirm submit | Valid ticketName | Submit | POST confirmed + ticket* · refresh |
| AC-TGYD-13 Confirm need | ticketName empty | Submit | ticketNeed · **không** POST |
| AC-TGYD-14 Doing | status confirmed | Tap next | POST doing · refresh |
| AC-TGYD-15 Reply open | status doing / done thiếu reply | Tap | Mở replyForm |
| AC-TGYD-16 Reply submit | replyText* · images 0–10 | Gửi | commit → POST done · refresh |
| AC-TGYD-17 Reply need | replyText empty | Submit | replyNeed · **không** POST |
| AC-TGYD-18 Status fail | POST 4xx/5xx | Fail | «Không đổi được trạng thái» · **cấm** fake ok |
| AC-TGYD-19 Ticket block | ticketId set | Render | Ticket + timeline toggle |
| AC-TGYD-20 Timeline empty | timeline=[] | Expand | «Chưa có mốc trên ticket.» |
| AC-TGYD-21 Back | Tap back | Navigate | → `toi-gop-y` |
| AC-TGYD-22 Dual | Same AC | iOS 6.9" + Android | Cùng copy/bind/kit · **cấm** raw Alert |
| AC-TGYD-23 Auth | 401 | GET/POST | Reuse login · **không** fake |
| AC-TGYD-24 No invent | Surface | Inspect | **Không** filter/export/search/PUT/DELETE |

## 5. Non-goals / Cấm

- ERP.* / Domains/Master · invent `api/v1/feedback` · `nhan-dan/gop-ys` · dedicated FeedbackController trên Mobile.Bff  
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role PO  
- Gộp `toi-gop-y` list · `toi-gop-y-moi` · shell `toi` · peer `feedback`  
- Filter / export / search · PUT/DELETE feedbacks · typed CRUD Kind A–G  
- Mock GET/status 200 làm SSOT · watermark · citizen · raw `UIAlert`/`AlertDialog`  
- Admin CTAs khi không Linm Soft · GPS edit pin · re-scan demo (`GAP-PO-DEMO-RESCAN-01`)

## 6. Gaps (handoff Design / SA / Dev)

| ID | Note | Owner next |
|----|------|------------|
| GAP-MOB-TGYD-NAV-01 | Native route `/toi/gop-y/:id` · back → list | Design + Dev |
| GAP-MOB-TGYD-SCR-01 | Dual Design pack · zone `FEEDBACK-DETAIL` · reviewUrl | Design |
| GAP-MOB-TGYD-GET-01 | GET by id bind §B · detailFail copy | SA + Dev |
| GAP-MOB-TGYD-MEDIA-01 | files + marks · pin read-only | SA + Dev |
| GAP-MOB-TGYD-ADMIN-01 | Linm Soft gate · copy/reject/confirm/reply | Design + Dev |
| GAP-MOB-TGYD-STATUS-01 | POST status lifecycle pending→…→done/rejected | SA + Dev |
| GAP-MOB-TGYD-PEER-01 | ≠ overwrite `feedback-*` P1 | Design + Dev |
| GAP-MOB-TGYD-URLMAP-01 | URL-MAP thiếu GET id + POST status — cite live · align | SA |

## 7. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios\|android/index.html` |
| zones | `FEEDBACK-DETAIL` · read fields · media+pin · ticket/timeline · reply · admin CTAs · confirmForm · replyForm · error |
| kit | `LinmTopBar` · `LinmBadge` · `LinmPrimaryButton` · ghost · image+pin · `LinmImageUpload` · Toast/error |
| reviewUrl | (Design fill) |
| peerStdUrl | — (native) |
| filter | none · export=none |
| adminGate | Linm Soft only |
| autoApprove | ON |
| next | `/agent-design-mobile` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:24:14.000Z |
| versionGate | ok |
| contentHash | sha256:tgyd-po-req-20261119a |
| analyContentHash | sha256:tgyd-hint-20261119a · sha256:tgyd-real-20261119a |
| status | done |
| taskId | task_76f98530 |
| changeScope | new_page |
| packKind | sheet |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
