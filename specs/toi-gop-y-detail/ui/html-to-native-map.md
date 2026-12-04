# html-to-native-map — toi-gop-y-detail

**Sources:** dual `#FEEDBACK-DETAIL` · DA controlHint · PO §2 · map skill `docs/html-to-native-map.md`  
**Cấm** WebView bọc HTML · invent `api/v1/feedback` / `nhan-dan/gop-ys` · ERP.* · `mfeStdUrl` · overwrite peer `feedback-*`

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-TGYD | Header | `.nav` / `.top-bar` · `.nav-title` | `LinmTopBar` | same | title **Chi tiết góp ý** · **cấm** badge P1/P2 |
| DES-MOB-TGYD | Back | `.back` + `#i-chevron-left` · text «Góp ý hệ thống» (iOS) | leading | `icon-btn` chevron only | pop → `toi-gop-y` |
| Error | Fail | `.state.error` `#detailError` | Text error | same | «Không tải được góp ý.» · hide `#bodyRoot` |
| Loading | Busy | `#detailLoading` | Text / skeleton | same | «Đang tải…» |
| Read label | Section | `.field label` | FieldLabel Text 13 | same | Màn hình/tính năng · Nội dung · Người gửi |
| Read value | Body | `.field .value` | Text 16 / secondary | same | empty `—` |
| Status | Badge | `.badge` | `LinmBadge` | same | statusLabel |
| Media | Gallery | `.shots` · `.shot` · `.pin` | image + pin overlay | same | hide empty · miss soft · pin RO |
| Ticket | Block | `#ticketBlock` | Text meta | same | ẩn !ticketId |
| Timeline | Toggle+list | `#timelineToggle` · `#timeline` | ghost + list meta | same | empty «Chưa có mốc trên ticket.» |
| Reply block | Read | `#replyBlock` | Text + gallery | same | ẩn empty |
| Admin Copy | Ghost | `#btnCopy` | ghost | same | clipboard · toast |
| Admin Reject | Ghost | `#btnReject` | ghost | same | canReject · POST rejected |
| Admin Next | Primary | `#btnNext` | `LinmPrimaryButton` | same | actionLabel · `isBusy` |
| Confirm form | Fields | `#confirmForm` | TextField / Date / TextArea | same | ticketName* · nextTicketId RO |
| Reply form | Fields | `#replyForm` | TextArea + `LinmImageUpload` | same | replyText* · 0–10 images |
| Toast | Banner | `#toast` | `LinmToast` | same | **cấm** alert · **cấm** fake ok |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `--md-primary` `#0C84C0` | brand primary tint |
| `--surface` `#F2F2F7` | page background |
| `.field label` 13 / value 16 / title 17 | Dynamic Type / M3 scale |
| padding 8–16 rhythm | HIG 8pt · M3 4dp grid |
| `.btn` radius 12 (iOS) / 24 (Android) | platform CTA shape OK |
| `.badge` pill | `LinmBadge` |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| default load → bind fields | UseCase GetFeedbackById · **chỉ** 200 |
| `?fail=1` / `?offline=1` | detailFail · hide body · **cấm** fake |
| `?admin=0` | hide admin chrome |
| Copy → toast | clipboard · copied / copyFail |
| Reject → busy → refresh | POST status=rejected |
| Next pending → open confirm | confirmForm · ticketName required |
| Confirm submit | POST confirmed + ticket* |
| Next confirmed → doing | POST doing |
| Next doing → reply form | replyText* · commit media · POST done |
| ticketNeed / replyNeed | toast · **không** POST |
| status fail | «Không đổi được trạng thái» |
| timeline toggle | local expand |
| back | pop `toi-gop-y` |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Load detail | `GET integration/feedbacks/{id}` |
| Change status | `POST integration/feedbacks/{id}/status` |
| Media read | `GET files/{id}/object` · `GET incident/image-marks?photoId=` |
| Reply upload | `POST files/commit` → `replyMediaIds` |
| Nav / toast / forms open | local |

**Cấm** invent FeedbackController trên Mobile.Bff · ERP.* · list/create trên slug.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| generatedAt | 2026-11-19T14:40:00.000Z |
| contentHashPrior | sha256:tgyd-hint-20261119a |
| taskId | `task_5f18daf9` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
