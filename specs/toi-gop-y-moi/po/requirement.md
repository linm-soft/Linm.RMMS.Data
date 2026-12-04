# PO Requirement — toi-gop-y-moi (mobile · sheet)

| | |
|---|---|
| feature | `toi-gop-y-moi` |
| title | [Mobile] [Tôi] → Gửi góp ý |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | native dual (iOS + Android) · **cấm** mfeStdUrl / WebView |
| parent | `toi-gop-y` CTA «Gửi góp ý mới» · back only |
| siblings | `toi-gop-y` (list) · `toi-gop-y-detail` (success target) — **không** gộp |
| peer | `feedback` P1 sheet Me — **không** overwrite |
| demo | **N/A** · zone web `FEEDBACK-FORM` · `data-phone-frame=430` |
| BFF | `POST files/commit` · `POST integration/feedbacks` · optional `POST incident/image-marks` · FileService + `AppFeedbacksController.Create` · **cấm ERP.*** · **cấm invent** `api/v1/feedback` / `nhan-dan/gop-ys` |
| thisAction | **Sheet gửi góp ý mới** only · validate · upload/commit · POST create · optional pin soft · toast → detail/list |
| taskId | `task_6a1e22fd` |
| prior | data_analy `confirmed` · contentHash `sha256:tgym-control-20261119a` / `sha256:tgym-real-20261119a` · hash skip · **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role PO |
| ctx | `docs/context/features/toi-gop-y-moi.md` · **created** PO |
| status | `confirmed` |

**Cấm:** invent typed CRUD · require image (minFiles=0) · filter/export · GPS pin · gộp list/detail/shell · overwrite `feedback-*` · ERP.* · mfeStdUrl · mock create 200 SSOT · raw Alert · watermark · citizen nhầm · re-scan demo.

## 1. Goal / DoD

Staff mở **Gửi góp ý** từ list `toi-gop-y` → form create: screen + body bắt buộc · ảnh 0–10 optional · pin optional soft · chuỗi commit→POST→marks → toast «Đã gửi góp ý» → replace detail hoặc list · dual kit iOS/Android.

**DoD (PASS khi):**
1. Screen `/toi/gop-y/moi` · zone `FEEDBACK-FORM` · TopBar «Gửi góp ý» · TextField + TextArea + ImageUpload (+ pin) + Primary «Gửi góp ý».
2. Validate local: empty screen → `screenNeed` · empty body → `bodyNeed` · upload busy → `imageBusy` · **không** bắt buộc ảnh.
3. Submit: per image commit `entityType=app-feedback` → `POST integration/feedbacks` `{screenName, body, mediaIds}` · Bearer · **không** mock 200.
4. Optional pins: `POST incident/image-marks` `replaceKind=Pin` · fail → toast `pinFail` soft · **giữ** feedback đã tạo.
5. Success 200 → toast `sent` · replace → `toi-gop-y-detail` + id nếu có else `toi-gop-y`.
6. Fail POST/commit/net → `sendFail` / formError · **cấm** fake ok.
7. Back → parent `toi-gop-y` · dirty → leave confirm · **không** gộp siblings · **≠** peer `feedback`.
8. Dual iOS 6.9" + Android emulator · cùng copy/bind/kit · **cấm** raw Alert.
9. **Cấm** filter/export/GPS · admin ticket/status trên slug create.

## 2. Screens / zones

| Field | VN | controlHint | Required | Notes |
|-------|----|-------------|----------|-------|
| pageTitle | Gửi góp ý | TopBar title | * | lookup `createTitle` |
| navBack | (back) | BackButton | * | → `toi-gop-y` · dirty leave |
| screenName | Màn hình/tính năng | TextField | * | max 256 · POST `screenName` · ph `screenPh` |
| body | Nội dung | TextArea | * | max 4000 · POST `body` · ph `bodyPh` |
| images | Hình ảnh đính kèm | ImageUpload | | 0–10 · ≤10MB jpeg/png/webp · purpose `app-feedback` → `mediaIds` |
| imageHint | Có thể gửi không kèm ảnh… | Text meta | | **cấm** `imageNeed` create |
| pinHint | Chạm màn hình để pin… | Text meta | | optional |
| pins | (ghim) | Tap overlay | | local nx/ny · soft marks |
| formError | (lỗi) | Text error | | screenNeed / bodyNeed / imageBusy / sendFail |
| btnSend | Gửi góp ý | PrimaryButton | * | busy «Đang gửi…» |
| toastOk | Đã gửi góp ý | Toast | | after create 200 |
| toastPinFail | Đã gửi góp ý, chưa lưu được ghim. | Toast | | soft |
| leaveModal | stay / leave | Confirm | | dirty back |
| filter / export / ticket / status | — | **OUT** | | **cấm** invent |

## 3. Action tree (1 action = 1 feature)

```
toi-gop-y                        ← parent list · CTA · không implement turn này
└── toi-gop-y-moi                ← THIS · sheet · FEEDBACK-FORM
    ├── back → toi-gop-y         ← chrome · dirty leave · không enqueue
    ├── pick/upload images       ← files init/PUT · in-page · không enqueue
    ├── pin on preview           ← local nx/ny · in-page · không enqueue
    ├── validate screen+body     ← local · không enqueue
    ├── commit attachments       ← POST files/commit · in-flow · không enqueue
    ├── submit create            ← POST integration/feedbacks · toast
    ├── pin marks (optional)     ← POST image-marks · soft · không enqueue
    └── success nav              ← replace → toi-gop-y-detail /:id · hoặc toi-gop-y
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `toi-gop-y-moi` | Sheet create + optional pin | sheet | **this** `task_6a1e22fd` |
| `toi-gop-y` | parent list / back | list | **không** (đã có) |
| `toi-gop-y-detail` | success target | sheet | **không** (queue riêng) |
| `feedback` | peer P1 sheet Me | sheet | **không** · **cấm** overwrite |
| `mobile-bff-file` | File lifecycle reuse | kit | **không** |

## 4. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TGYM-01 Open | Login · list `toi-gop-y` | Tap CTA / mở `/toi/gop-y/moi` | Form empty · TopBar «Gửi góp ý» · Primary |
| AC-TGYM-02 Val screen | screen empty | Tap Gửi | `screenNeed` · **0** POST |
| AC-TGYM-03 Val body | body empty · screen OK | Tap Gửi | `bodyNeed` · **0** POST |
| AC-TGYM-04 No image OK | screen+body OK · 0 ảnh | Tap Gửi | Commit skip · POST feedbacks mediaIds=[] · toast sent |
| AC-TGYM-05 Upload busy | image uploading | Tap Gửi | `imageBusy` · block |
| AC-TGYM-06 Commit+create | 1–N ảnh pending | Tap Gửi | commit `app-feedback` → POST feedbacks · toast sent |
| AC-TGYM-07 Pin soft | pins local · marks fail | After create 200 | toast pinFail · feedback **giữ** · nav vẫn chạy |
| AC-TGYM-08 Success nav | POST 200 · có id | After toast | replace → `toi-gop-y-detail` + id |
| AC-TGYM-09 Success list | POST 200 · không id | After toast | replace → `toi-gop-y` |
| AC-TGYM-10 Fail | net/4xx/5xx | Submit | `sendFail` · **cấm** fake 200 |
| AC-TGYM-11 Dirty leave | form dirty | Back | leave confirm · stay/leave |
| AC-TGYM-12 Clean back | form pristine | Back | → `toi-gop-y` · **0** confirm |
| AC-TGYM-13 Dual | Same AC | iOS 6.9" + Android emulator | Cùng copy/bind/kit · **cấm** raw Alert |
| AC-TGYM-14 Auth | 401 | POST/upload | Reuse login · **không** fake ok |
| AC-TGYM-15 No filter/export | Form surface | Inspect | **Không** filter/export/GPS · **không** require image |

## 5. Non-goals / Cấm

- ERP.* / Domains/Master · invent `api/v1/feedback` · `nhan-dan/gop-ys` · dedicated FeedbackController trên Mobile.Bff  
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role PO  
- Gộp `toi-gop-y` list · `toi-gop-y-detail` · peer `feedback` · shell `toi`  
- Require ≥1 ảnh · invent filter/export · GPS trên pin · client admin ticket/status  
- Mock create 200 làm SSOT · watermark · citizen cổng dân · raw `UIAlert`/`AlertDialog`  
- Re-scan demo HTML / crawl DemoRoot (`GAP-PO-DEMO-RESCAN-01`)

## 6. Gaps (handoff Design / SA / Dev)

| ID | Note | Owner next |
|----|------|------------|
| GAP-MOB-TGYM-NAV-01 | Push sheet từ list · back dirty leave | Design + Dev |
| GAP-MOB-TGYM-SCR-01 | Dual Design pack `FEEDBACK-FORM` + reviewUrl | Design |
| GAP-MOB-TGYM-POST-01 | POST feedbacks · toast · replace detail/list | SA + Dev |
| GAP-MOB-TGYM-FILE-01 | Reuse `mobile-bff-file` · purpose `app-feedback` · min 0 max 10 | SA + Dev |
| GAP-MOB-TGYM-PIN-01 | Optional pin · marks soft-fail | Design + Dev |
| GAP-MOB-TGYM-VAL-01 | screen+body required · ảnh optional · busy block | Design + Dev |
| GAP-MOB-TGYM-PEER-01 | ≠ overwrite `feedback-*` P1 | Design + Dev |
| DEP-LIST | Parent `toi-gop-y` CTA entry | PO note · không block sheet DoD |
| DEP-DETAIL | Sibling success target | PO note · fallback list nếu detail chưa sẵn |

## 7. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios\|android/index.html` |
| zones | `FEEDBACK-FORM` · screenName · body · images · pins · btnSend · toast/leave |
| kit | `LinmTopBar` · `LinmTextField` · `LinmTextArea` · `LinmImageUpload` · pin overlay · `LinmPrimaryButton` · `LinmToast` · confirm |
| reviewUrl | (Design fill) |
| peerStdUrl | — (native) |
| filter | none · export=none |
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
| generatedAt | 2026-11-19T12:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-po-req-20261119a |
| analyContentHash | sha256:tgym-control-20261119a |
| status | done |
| taskId | task_6a1e22fd |
| changeScope | new_page |
| packKind | sheet |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
