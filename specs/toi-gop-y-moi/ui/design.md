# Design — toi-gop-y-moi (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_10fddcaa`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-gop-y-moi` |
| Title | [Mobile] Gửi góp ý |
| Role | `design` |
| thisAction | Sheet create FEEDBACK-FORM only · screen+body · ảnh 0–10 · pin soft · POST create |
| parent | `toi-gop-y` CTA «Gửi góp ý mới» · back · dirty leave confirm · **không** gộp list/detail |
| peer | `feedback` P1 Me sheet — **cấm** overwrite `feedback-*` |
| siblings | `toi-gop-y` (list) · `toi-gop-y-detail` (success target) |
| kit_missing_confirm | **implement_kit** · `LinmTextField` · `LinmTextArea` · `LinmImageUpload` · pin overlay · `LinmPrimaryButton` · confirm · `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `FeedbackFormPage` zone `FEEDBACK-FORM` |
| formPattern | TextField + TextArea + ImageUpload(0–10) + pin · primary POST · confirm local |
| analyHash | `sha256:tgym-control-20261119a` |
| updatedAt | `2026-11-19T19:35:00.000Z` |
| taskId | `task_10fddcaa` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-gop-y-moi.md` |
| DEM | **N/A** · zone web `FEEDBACK-FORM` (hash skip) |
| CH | `_data-analy/toi-gop-y-moi-control-hint.md` |
| RD | `_data-analy/toi-gop-y-moi-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-TGYM-01..15 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi-gop-y` · scroll form · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 · web ref `data-phone-frame=430` |
| Chrome | LargeTitle / TopAppBar «Gửi góp ý» + back «Góp ý» · **không** TabBar trên slug |
| Action this slug | Validate screen+body · commit `app-feedback` → POST `integration/feedbacks` → optional marks · toast → detail/list |
| Leave | Dirty back → confirm kit · **cấm** raw UIAlert |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-FEEDBACK-FORM` `FEEDBACK-FORM` `#feedbackForm` | Gửi góp ý | form + send |
| `#screenName` | Màn hình/tính năng | TextField required |
| `#body` | Nội dung | TextArea required |
| `#images` | Hình ảnh đính kèm | ImageUpload 0–10 |
| `#imageHint` / `#pinHint` | meta | secondary text |
| `#pinOverlay` | Ghim trên ảnh | Tap nx/ny |
| `#btnSend` | Gửi góp ý | Primary POST |
| `#formError` | Lỗi | validation / API |
| `#toastOk` / `#toastPinFail` | Toast | success / soft |
| `#leave-modal` | Leave dirty | Ở lại / Rời đi |

### IA lock

```
toi-gop-y CTA → toi-gop-y-moi / FEEDBACK-FORM
  mount → empty form (no GET) · ảnh optional
  edit → dirty · canSubmit = screen+body non-empty · !uploading
  add image → gallery/camera · max 10 · ≤10MB · purpose app-feedback
  pin tap → local marks trên preview · không GPS
  send → validate → commit files → POST feedbacks {screenName,body,mediaIds}
    → optional POST image-marks soft
    200 → toast «Đã gửi góp ý» · replace → /toi/gop-y/{id} hoặc list
    marks fail → soft toast pinFail · keep created
    fail → formError · cấm fake 200
  back clean → toi-gop-y
  back dirty → #leave-modal · Ở lại / Rời đi
```

**Cấm** invent export/filter · require image · invent `api/v1/feedback` / `nhan-dan/gop-ys` · gộp list/detail · overwrite peer `feedback-*` · mfeStdUrl · ERP.* · raw alert · GPS trên pin.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Gửi góp ý | `LinmLargeTitle` / `LinmTopBar` | `createTitle` |
| navBack | Góp ý | system back | → `toi-gop-y` · dirty → leave |
| screenName | Màn hình/tính năng | `LinmTextField` | required · max 256 · ph `screenPh` |
| body | Nội dung | `LinmTextArea` | required · max 4000 · ph `bodyPh` |
| images | Hình ảnh đính kèm | `LinmImageUpload` / PhotoRow | optional 0–10 · `app-feedback` |
| imageHint | Có thể gửi không kèm ảnh… | Text meta | **cấm** require image |
| pinHint | Chạm màn hình để pin… | Text meta | optional |
| pins | (ghim) | Tap overlay | local → marks soft |
| formError | screenNeed / bodyNeed / imageBusy / sendFail | error text | |
| btnSend | Gửi góp ý | `LinmPrimaryButton` | busy «Đang gửi…» |
| toastOk | Đã gửi góp ý | `LinmToast` | after create 200 |
| toastPinFail | Đã gửi góp ý, chưa lưu được ghim. | `LinmToast` | soft |
| leaveTitle | Rời khỏi trang? | confirm kit | `#leave-modal` |
| leaveBody | Thay đổi chưa lưu sẽ bị mất. | confirm body | DES leave |
| leaveStay / leaveGo | Ở lại / Rời đi | secondary / danger | discard → list |
| filter / export / ticket / status | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| empty | form blank · send disabled · 0 ảnh |
| editing | dirty · canSubmit derived |
| invalid | formError screenNeed / bodyNeed · send disabled |
| uploading | imageBusy · send blocked |
| saving | busy «Đang gửi…» · fields disabled |
| success | toastOk · replace detail `/:id` hoặc list |
| pinFail | toastPinFail soft · keep created · vẫn nav |
| fail | formError sendFail · **cấm** fake ok |
| leave-confirm | `#leave-modal` dirty back |
| offline | formError · **cấm** fake 200 |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `FEEDBACK-FORM` · `#feedbackForm` · `DES-MOB-FEEDBACK-FORM` |
| SSOT | control-hint · FeedbackFormPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back Góp ý · title Gửi góp ý
[form]       #feedbackForm · screenName · body
[images]     #images 0–10 · #imageHint · #pinHint · #pinOverlay
[error]      #formError
[cta]        #btnSend Gửi góp ý / Đang gửi…
[toast]      #toastOk · #toastPinFail soft
[leave]      #leave-modal dirty discard
[OUT]        export · filter · TabBar · ticket · status · require image
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| success | `#3CB448` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card radius | 12–16 |
| type | ≥13 / 16 |

**kit_missing_confirm:** `implement_kit` — TextField · TextArea · ImageUpload · pin overlay · PrimaryButton · confirm · Toast dual.

## 7. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual `ios/index.html` · `android/index.html` (**GAP-MOB-DES-PFX-01**) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:35:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:tgym-control-20261119a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
