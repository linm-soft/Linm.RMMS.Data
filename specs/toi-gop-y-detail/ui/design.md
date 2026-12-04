# Design — toi-gop-y-detail (mobile sheet · detail)

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-detail` |
| title | [Mobile] Chi tiết góp ý |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| design_confirm | **approve** (`task_5f18daf9`) |
| packKind | **`sheet`** (read detail + admin status/reply · **cấm** typed CRUD / Kind A–G) |
| changeScope | `new_page` |
| stack | `native_dual` |
| taskId | `task_5f18daf9` |
| priorPo | `po/requirement.md` **confirmed** · `handoff/po-compact.md` |
| priorDa | `_data-analy/toi-gop-y-detail-control-hint.md` + `toi-gop-y-detail-real-data.md` **confirmed** · contentHash `sha256:tgyd-hint-20261119a` / `sha256:tgyd-real-20261119a` · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| parent | `toi-gop-y` row · back only |
| siblings | `toi-gop-y` · `toi-gop-y-moi` — **không** gộp |
| peer | `feedback` P1 — **không** overwrite |
| adminGate | Linm Soft session only · non-admin read-only |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `yarn start:std` ở Design |
| kit_missing_confirm | **N/A** — kit map đủ (`LinmTopBar` · `LinmBadge` · FieldLabel · `LinmPrimaryButton` · ghost · image+pin · `LinmTextField` · `LinmTextArea` · `LinmImageUpload` · `LinmToast`) |
| updatedAt | `2026-11-19T14:40:00.000Z` |

## reviewUrl (dual — REQUIRED)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html` |
| iOS fail | same + `?fail=1` | `…/ios/index.html?fail=1` |
| iOS offline | same + `?offline=1` | `…/ios/index.html?offline=1` |
| iOS non-admin | same + `?admin=0` | `…/ios/index.html?admin=0` |
| iOS confirm | same + `?admin=1&status=pending` | `…/ios/index.html?admin=1&status=pending` |
| iOS reply | same + `?admin=1&status=doing` | `…/ios/index.html?admin=1&status=doing` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html` |
| Android fail / offline / admin | same query params | dual parity |
| Workflow (ref) | web zone `FEEDBACK-DETAIL` · `data-phone-frame=430` | cite only · hash skip · **cấm** re-scan |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301.

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 (web cite `data-phone-frame=430`) | 412×915 |
| Back | `#i-chevron-left` + **Góp ý hệ thống** | icon-btn chevron only |
| Title | **Chi tiết góp ý** 17 | TopAppBar ~20 |
| Shell | **không** Tab 5 trên pack (push từ list) | same |
| pack tabs | **none** · **cấm** invent segment (`GAP-TAB-01`) | same |
| filter / export | **none** · **cấm** invent | same |
| Surface | full screen `#FEEDBACK-DETAIL` · scroll | same |
| Badge header | **cấm** P1/P2 | same |

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-TGYD` | Screen owner `#FEEDBACK-DETAIL` | push từ `toi-gop-y` | same | `data-zone=FEEDBACK-DETAIL` |
| Error | `detailError` | Text error | same | «Không tải được góp ý.» · hide body |
| Read rows | screenName · body · sender · submittedAt | FieldLabel + Text | same | empty `—` |
| Media | images + pin RO | image kit + pin overlay | same | hide nếu mediaIds=[] · miss soft |
| Status | badge | `LinmBadge` | same | statusLabel |
| Ticket | ticket* + timeline | Text + ghost toggle | same | ẩn nếu !ticketId |
| Reply block | reply* | Text + gallery | same | ẩn empty |
| Admin bar | Copy · Loại bỏ · Primary | ghost + `LinmPrimaryButton` | same | Linm Soft only |
| Confirm form | ticketName* · nextTicketId RO · due · note | TextField / Date / TextArea | same | POST confirmed |
| Reply form | replyText* · images 0–10 | TextArea + `LinmImageUpload` | same | POST done |
| Toast | copied / copyFail / statusFail / need | `LinmToast` | same | **cấm** raw Alert |

## SF ↔ Material icon

| `#i-*` | Motif | SF Symbol | Material |
|--------|-------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-pin` | circle pin mark | `mappin.circle` | `Place` |

**Cấm** invent `#i-*` lệch dual · **cấm** tab icons mới trên pack.

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Title | **Chi tiết góp ý** |
| Back (iOS) | **Góp ý hệ thống** |
| Loading | **Đang tải…** |
| detailFail | **Không tải được góp ý.** |
| statusFail | **Không đổi được trạng thái** |
| imageMiss | **Không tải được ảnh đính kèm.** |
| screenName label | **Màn hình/tính năng** |
| body label | **Nội dung** |
| sender label | **Người gửi** |
| ticketName | **Tên ticket** |
| ticketId | **Số ticket** |
| ticketDueOn | **Dự kiến hoàn thành** |
| confirmNote | **Ghi chú** |
| timeline show | **Xem timeline** |
| timeline hide | **Ẩn timeline** |
| timeline empty | **Chưa có mốc trên ticket.** |
| reply label | **Phản hồi** |
| btnCopy | **Copy** |
| btnReject | **Loại bỏ** |
| action confirmed | **Xác nhận** |
| action doing | **Thực hiện** |
| action done | **Hoàn thành** |
| confirm submit | **Xác nhận ticket** |
| reply submit | **Gửi phản hồi** |
| toast copied | **Đã copy** |
| toast copyFail | **Không copy được** |
| ticketNeed | **Nhập tên ticket** |
| replyNeed | **Nhập phản hồi** |
| status.pending | **Chờ xác nhận** |
| status.confirmed | **Đã xác nhận** |
| status.doing | **Đang thực hiện** |
| status.done | **Đã thực hiện** |
| status.rejected | **Loại bỏ** |
| empty | **—** |

**Cấm ship:** watermark · device label «iPhone»/«· Android» · «Có mạng» · fake toast ok khi GET/POST fail · filter/export/search · citizen copy · overwrite peer `feedback`.

## Kit map

| Demo | Kit iOS+Android | Notes |
|------|-----------------|-------|
| `.nav` / `.top-bar` | `LinmTopBar` | leading back · title |
| `.field` / `.block` | FieldLabel + Text | read rows |
| `.badge` | `LinmBadge` | status |
| `.shots` + pin | image + pin overlay | marks nx/ny RO · **không** GPS |
| `.btn-ghost` | ghost button | Copy · Loại bỏ · timeline |
| `.btn-primary` | `LinmPrimaryButton` | next / confirm / reply · `isBusy` |
| confirm inputs | `LinmTextField` · Date · `LinmTextArea` | ticketName* max 128 · note max 4000 |
| reply upload | `LinmImageUpload` | purpose `app-feedback` · 0–10 |
| `#toast` | `LinmToast` | **cấm** `UIAlert` / `AlertDialog` |

### kit_missing_confirm

**N/A** — đủ kit map (`GAP-MOB-ACT-05`). **Cấm** invent tên kit.

## controlHint ↔ DES

| id | controlHint | DES |
|----|-------------|-----|
| pageTitle | TopBar | `DES-MOB-TGYD` header |
| navBack | BackButton | leading → `toi-gop-y` |
| detailError | Text error | error state |
| screenName / body / sender / submittedAt | Text read / meta | read block |
| images | Image+pin | media |
| status | Badge | `LinmBadge` |
| ticket* / timeline | Text / Timeline | ticket block |
| reply* | Text / Image | reply block |
| btnCopy / btnReject / btnNext | Button | admin bar |
| confirmForm / replyForm | fields + upload | in-page forms |
| filter / export / PUT / DELETE | OUT | **cấm** |

## States (proto query)

| Query | UI |
|-------|-----|
| (default) | GET OK · status=doing · ticket+timeline · reply block · `?admin=1` CTAs |
| `?fail=1` / `?offline=1` | detailFail · hide body |
| `?admin=0` | read-only · **không** admin chrome |
| `?admin=1&status=pending` | confirmForm path |
| `?admin=1&status=confirmed` | Primary «Thực hiện» |
| `?admin=1&status=doing` | replyForm path |
| `?admin=1&status=done` | reply nếu thiếu · else read |
| `?nomedia=1` | ẩn gallery |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Load | `GET integration/feedbacks/{id}` |
| Status | `POST integration/feedbacks/{id}/status` |
| Media | `POST files/commit` · `GET files/{id}/object` · `GET incident/image-marks?photoId=` |
| OUT | list/create · PUT/DELETE · invent `api/v1/feedback` · ERP.* |

## GAP close (Design)

| ID | Quyết định |
|----|------------|
| GAP-MOB-TGYD-SCR-01 | Dual prototype + reviewUrl **PASS** |
| GAP-MOB-TGYD-NAV-01 | Back chrome → `toi-gop-y` · **IN** |
| GAP-MOB-TGYD-ADMIN-01 | Admin chrome gated · forms in-page · **IN** |
| GAP-MOB-TGYD-PEER-01 | ≠ overwrite `feedback-*` · **chốt** |
| GAP-DES-DEMO-RESCAN-01 | hash skip · **cấm** re-scan |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:40:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:tgyd-hint-20261119a · sha256:tgyd-real-20261119a |
| real_view_parity | v1 |
| design_confirm | approve |
| taskId | `task_5f18daf9` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
