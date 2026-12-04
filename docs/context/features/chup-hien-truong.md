# Chụp hiện trường (Nhận diện mặt đường) — Feature Context

> **Slug:** `chup-hien-truong` · **Module:** `AiVision` + `Incident` (+ `Patrol`) · **Phase:** P1 native  
> **Status:** Context · **packKind:** `sheet` (BY-URL / STATUS) · **surface:** full `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE`  
> **Web SSOT:** `VisCapturePage` · route `/chup-hien-truong` · product `/incident/vis` · peer `web-rmms-vis-capture`  
> **Native peer:** `vis-capture` — **cùng wire** · **không** overwrite pack peer · **không** gộp `camera-tuan` / `cam-patrol` / `phan-anh`  
> **Entry:** `van-de` / `incident-list` banner · AI hub chip  
> **BE:** `Linm.RMMS.WebService` · `api/v1/ai-vision/detect` · `api/v1/ai-vision/uploads/*` · `api/v1/incident/incidents` · `api/v1/patrol/sessions` · domain **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/*` proxy · **cấm** invent `api/v1/chup-hien-truong`  
> **Queue:** `qlbd-mobile` · **cấm** `yarn run-implement` MAIN3 · **cấm** mfeStdUrl

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Chụp ảnh hiện trường mặt đường + GPS chốt → POST nhận diện → hiện phân loại/mức → user **Gắn sự cố** hoặc **Bỏ qua** |
| Persona | Tuần đường · hiện trường |
| Title UI | «Nhận diện mặt đường» (chrome) · slug URL `chup-hien-truong` |
| DoD P1 | Dual iOS+Android · PhotoRow + GPS · POST detect · rows · Gắn sự cố → POST incident + DetectionId · Bỏ qua dismiss · **cấm** fake lat/lng · **cấm** nhận diện on-device · **cấm** invent path · **cấm** ERP.* |
| Design rule | Sai số **> 30 m** hoặc thiếu GPS → **không** gửi detect · nhãn «Vị trí đã chốt» / sai số — **không** tên thuật toán |

## 2. Design / UI

| Zone | Pattern | DES-ID | Notes |
|------|---------|--------|-------|
| Surface | Full (tab `incident` / `van-de`) | `DES-MOB-VIS-CAPTURE` | Title «Nhận diện mặt đường» · back → list vấn đề |
| Photos | PhotoRow + camera | — | `openCapture('vision')` · `#i-camera` · section «Ảnh hiện trường» |
| Result | 4 list rows | — | Vị trí đã chốt · Sai số · Phân loại · Mức (+ badge) |
| Primary | Gắn sự cố | — | toast «Đã gắn sự cố» |
| Secondary | Bỏ qua | — | dismiss → list · dual parity Android |
| Gate | Banner / toast | Pattern B | GPS deny · Acc>30 · missing photo |

**Không** gộp: `camera-tuan` / `cam-patrol` (finder) · `anh-vi-tri` / `photo-geo-capture` (gim vật thể) · `phan-anh` / `van-de-moi` form · `cam-view` · invent sheet chrome riêng slug.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| POST | `ai-vision/uploads/init` | AiVision uploads | Live · optional |
| PUT | `ai-vision/uploads/{id}/object` | uploads Put | Live · optional |
| POST | `ai-vision/uploads/complete` | uploads Complete | Live · optional |
| POST | `ai-vision/detect` | `AiVisionOpsController.Detect` | Live · `DetectAiVisionRequest` |
| GET | `ai-vision/detections/{id}` | detections GetById | Live · optional |
| GET | `patrol/sessions` | Patrol sessions | Live · optional Route/Km |
| POST | `incident/incidents` | Incidents Create | Live · Gắn sự cố |
| GPS / camera | — | Device | **không** API |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** app `:5101` · invent `api/v1/chup-hien-truong*`.

## 4. Sibling

| Slug | Quan hệ |
|------|---------|
| `van-de` / `incident-list` | Entry banner + back |
| `vis-capture` | Native peer cùng wire · **không** overwrite |
| `web-rmms-vis-capture` | Web MFE peer · std `/chup-hien-truong` |
| `camera-tuan` | Finder tuần · sibling OUT |
| `anh-vi-tri` | Photo-geo · sibling OUT |
| `phan-anh` | Form sự cố · sibling OUT |
| `patrol-offline` | Queue mất sóng · reuse |

## 5. Demo SSOT (Design fallback)

| Field | Value |
|-------|-------|
| Loc | QL.1 · Km 1556+050 |
| Accuracy | ±4 m |
| Phân loại | Nứt dọc |
| Mức | Cao |
| Toast ok | Đã gắn sự cố |
| Gate GPS | Không POST detect nếu thiếu GPS hoặc Acc > 30 m |

## 6. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-CHT-NAV-01 | Native route/sheet owner slug `chup-hien-truong` · surface reuse `#sc-vis-capture` |
| GAP-MOB-CHT-DUAL-01 | Design dual iOS 390×844 · Android 412×915 · parity «Ảnh hiện trường» + «Bỏ qua» |
| GAP-MOB-CHT-WIRE-01 | **CLOSED** cite · cùng wire vis-capture / URL-MAP · **cấm** invent |
| GAP-MOB-CHT-GPS-01 | Client gate AccuracyM ≤ 30 m trước detect |
| GAP-MOB-BFF-01 | Không — proxy catch-all đủ path domain |

## Cite

- `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `SCREEN-HISTORY.md`
- `docs/context/features/vis-capture.md` · `web-rmms-vis-capture.md`
- `specs/_data-analy/vis-capture-*.md`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T02:57:39.152Z` |
