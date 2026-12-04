# UX analy — toi-gop-y-moi

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-gop-y-moi-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi-gop-y CTA «Gửi góp ý mới» → push toi-gop-y-moi / FEEDBACK-FORM (DES-MOB-FEEDBACK-FORM)
  empty form → edit screen+body · optional images/pins
  Gửi góp ý → validate → commit app-feedback → POST integration/feedbacks
    → optional image-marks soft
    200 → toast «Đã gửi góp ý» · replace detail /:id hoặc list
    marks fail → soft pinFail · keep created
    fail → formError · cấm fake 200
  back clean → toi-gop-y
  back dirty → leave confirm · Ở lại / Rời đi
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar chrome: **không** trên slug này (push từ list).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-FEEDBACK-FORM `FEEDBACK-FORM` `#feedbackForm` | Gửi góp ý | LargeTitle + back Góp ý | TopAppBar + back | send |
| `#screenName` / `#body` | TextField + TextArea | kit fields | same | required |
| `#images` + pin | Upload 0–10 + tap | PhotoRow + overlay | same | optional |
| `#leave-modal` | Leave dirty | HIG alert style | Material dialog | Ở lại / Rời đi |

## 3. Zone

### DES-MOB-FEEDBACK-FORM `FEEDBACK-FORM`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back Góp ý | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Screen | Màn hình/tính năng | `.field` | `LinmTextField` | same |
| Body | Nội dung | `.area` | `LinmTextArea` | same |
| Images | Đính kèm 0–10 | `.upload` | `LinmImageUpload` | same |
| Hints | imageHint · pinHint | meta | Text secondary | same |
| Pin | Tap trên preview | overlay | mention pin | same · không GPS |
| Error | need / busy / fail | `.error` | Text error | same |
| CTA | Gửi góp ý / Đang gửi… | `.btn` | `LinmPrimaryButton` | same |
| Toast | sent / pinFail | toast | `LinmToast` | same |
| Leave | Rời khỏi trang? | PhoneFrameConfirm | confirm kit | same |

**States:** empty · editing · invalid · uploading · saving · success · pinFail · fail · leave-confirm · offline  
**OUT:** export · filter · ticket · status · require image · peer overwrite · GPS pin.

## 4. Copy SSOT

Gửi góp ý · Màn hình/tính năng · Màn hình hoặc tính năng cần góp ý · Nội dung · Mô tả việc cần sửa hoặc bổ sung · Hình ảnh đính kèm · Có thể gửi không kèm ảnh. JPEG/PNG/WebP, tối đa 10MB, tối đa 10 ảnh. · Chạm màn hình để pin input bạn muốn mention. · Nhập màn hình hoặc tính năng. · Nhập nội dung góp ý. · Ảnh đang tải lên. · Gửi góp ý · Đang gửi… · Đã gửi góp ý · Không gửi được góp ý · Đã gửi góp ý, chưa lưu được ghim. · Rời khỏi trang? · Thay đổi chưa lưu sẽ bị mất. · Ở lại · Rời đi · Góp ý

**Cấm:** watermark process · raw `alert` · fake toast ok · require image · invent copy lệch `FEEDBACK_LOOKUP_STATIC`.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug create (list signal ở sibling `toi-gop-y`).

## 7. Pictogram

Back system chevron dual. Add-photo outline trên upload. Pin marker outline trên preview — **cấm** `Icons.Filled` Material mặc định.

## 8. Motion

Không `/wf-anim`. Upload thumb appear · pin drop · leave modal · toast auto-dismiss · busy CTA.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-TGYM-NAV-01 | push từ list CTA | **PASS** · back → `toi-gop-y` |
| GAP-MOB-TGYM-SCR-01 | dual FEEDBACK-FORM | **PASS** ios+android |
| GAP-MOB-TGYM-POST-01 | POST create + toast + nav | **PASS** |
| GAP-MOB-TGYM-FILE-01 | commit app-feedback | **PASS** · 0–10 |
| GAP-MOB-TGYM-PIN-01 | marks soft | **PASS** · pinFail soft |
| GAP-MOB-TGYM-VAL-01 | screen+body · ảnh optional | **PASS** |
| GAP-MOB-TGYM-PEER-01 | peer feedback | **PASS** · không overwrite |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | field / upload / pin / CTA / leave / toast | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:35:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
