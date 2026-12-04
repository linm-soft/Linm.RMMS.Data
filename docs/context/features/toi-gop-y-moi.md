# Gửi góp ý — Feature Context (mobile sheet · web `/toi/gop-y/moi`)

> **Slug:** `toi-gop-y-moi` · **Module:** WebRmmsFeedback create → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX PO · **sourceKind:** MFE `FeedbackFormPage` · BY-URL `/toi/gop-y/moi`  
> **Kind:** **sheet** — create form screen+body+ảnh+pin · **cấm** typed CRUD / Kind A–G / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackFormPage.tsx` · `URL-MAP` · `BY-URL` · `_data-analy/toi-gop-y-moi-*`  
> **Demo:** N/A · zone `FEEDBACK-FORM` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · FileService + Integration + image-marks · **cấm ERP.*** · **cấm** invent path  
> **Parent:** `toi-gop-y` CTA «Gửi góp ý mới» · **Siblings:** `toi-gop-y` · `toi-gop-y-detail` · **Peer P1:** `feedback` — **không** overwrite

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet gửi góp ý mới: validate local · upload/commit optional · POST create · pin soft · toast → detail/list |
| Persona | Tuần đường · Tuần kiểm · Quản lý · hiện trường (từ list Góp ý) |
| App hiện có | Web MFE `/toi/gop-y/moi` live · native pack greenfield |
| DoD | Dual SwiftUI + Compose · kit TopBar/TextField/TextArea/ImageUpload/Primary/Toast · POST thật · ảnh optional (minFiles=0) |
| Align | Native only · **cấm** `mfeStdUrl` · **cấm** require image · **cấm** invent filter/export |
| API | `POST files/commit` · `POST integration/feedbacks` · optional `POST incident/image-marks` |

## 2. Design / UI (`FEEDBACK-FORM`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Gửi góp ý | TopBar / LargeTitle |
| navBack | (back) | → `toi-gop-y` · dirty → leave confirm |
| screenName | Màn hình/tính năng | required · max 256 · ph screenPh |
| body | Nội dung | required · max 4000 · ph bodyPh |
| images | Hình ảnh đính kèm | optional 0–10 · purpose `app-feedback` |
| imageHint | Có thể gửi không kèm ảnh… | meta · **cấm** bắt buộc ảnh |
| pinHint | Chạm màn hình để pin… | meta · optional |
| pins | (ghim) | tap overlay · nx/ny · soft-fail marks |
| btnSend | Gửi góp ý | Primary · busy «Đang gửi…» |
| formError | screenNeed / bodyNeed / imageBusy / sendFail | validation / API |
| toastOk | Đã gửi góp ý | after create 200 |
| toastPinFail | Đã gửi góp ý, chưa lưu được ghim. | soft |
| leaveModal | stay / leave | dirty back |

## 3. Data / BFF

| | |
|--|--|
| Prefix | `mobile-bff/api/v1` |
| Write | `POST files/init` · `PUT files/{id}/object` · `POST files/commit` `{uploadId, entityType:app-feedback}` |
| Create | `POST integration/feedbacks` `{screenName, body, mediaIds}` |
| Marks | `POST incident/image-marks` `{photoId, replaceKind:Pin, marks[]}` · soft |
| BE fill | sender/role · `category=de-xuat` · `status=pending` · `submittedAt` · code `FB-…` |
| OUT slug | list/status/PUT/DELETE · filter/export · invent `api/v1/feedback` · `nhan-dan/gop-ys` · require image · GPS pin |

## 4. Submit sequence (web SSOT)

1. Validate screen + body · block nếu upload busy  
2. Per image: known attachmentId **hoặc** commit `entityType=app-feedback`  
3. POST feedbacks → toast sent  
4. Optional pins → image-marks · catch → pinFail soft  
5. Replace → `/toi/gop-y/{id}` nếu có id else `/toi/gop-y`

## 5. Cấm

- Invent path · ERP.* · mock create 200 SSOT · mfeStdUrl  
- Gộp list/detail/shell · overwrite peer `feedback` · citizen  
- Require ≥1 ảnh · invent filter/export/GPS trên pin · admin ticket/status trên create  

## 6. Links

| Artifact | Path |
|----------|------|
| control-hint | `specs/_data-analy/toi-gop-y-moi-control-hint.md` |
| real-data | `specs/_data-analy/toi-gop-y-moi-real-data.md` |
| bff | `specs/_data-analy/toi-gop-y-moi-bff-endpoints.md` |
| action-tree | `specs/_data-analy/toi-gop-y-moi-action-tree.md` |
| PO | `specs/toi-gop-y-moi/po/requirement.md` |

---
<!-- CTX PO · toi-gop-y-moi · skillVersion=2026.11.18.1 · 2026-11-19 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T13:01:50.917Z` |
