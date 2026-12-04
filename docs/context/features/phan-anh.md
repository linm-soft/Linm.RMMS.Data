# Phản ánh hiện trường — Feature Context (native BY-URL)

> **Slug:** `phan-anh` · **Module:** `Incident` + `Patrol` + `Integration` + `Gis` (+ File / AiVision via capture) · **Phase:** P1 native  
> **Status:** data_analy · **packKind:** `sheet` (BY-URL · STATUS · **≠** peer `field-reflect` packKind=`screen`)  
> **Demo:** **N/A** · Design dual proto next · zone web `FR-00` / `#FR-REFLECT` · `DES-MOB-FIELD-REFLECT`  
> **BE:** `Linm.RMMS.WebService` · DOMAIN-MAP Incident · Patrol · Integration · Gis · **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/*`  
> **Web SSOT:** `WebRmmsFieldReflectLayout` + `IncidentCreatePage` · route `/phan-anh`  
> **Peers:** `field-reflect.md` · `web-rmms-field-reflect.md` · `incident-create.md` · `van-de-moi` · `anh-vi-tri` · `chup-hien-truong`  
> **taskId:** `task_f567cb26`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet **Phản ánh hiện trường**: pick loại TS (hoặc chưa xác định) → form kind · checklist · ảnh pin · chainage · ca/tuyến · GPS · mức · mô tả → **Tạo vấn đề** `POST incident/incidents` · offline queue khi mất sóng |
| Persona | NV tuần đường (BDTX) · cán bộ tuần kiểm |
| Entry | Field hub / home → `/phan-anh` · **≠** `/van-de/moi` (cùng component · slug khác) |
| DoD P1 | Dual native sheet · BY-URL owner `phan-anh` · live sessions · **cấm** fake GPS · **cấm** mfeStdUrl · **cấm** invent `api/v1/phan-anh*` |
| Design rule | Layout title «Phản ánh hiện trường» · form reuse IncidentCreate · PhotoRow → `anh-vi-tri` / capture sheet |

## 2. Design / UI

| Zone | Pattern | DES-ID | Notes |
|------|---------|--------|-------|
| Host | Sheet→screen phone ≤430 | `DES-MOB-FIELD-REFLECT` | `#FR-REFLECT` · `data-zone=FR-00` |
| Pick | Asset grid / unidentified | — | search · radio Đã/Chưa xác định |
| Form | Full form | — | kind pills · checklist · photos · chainage · session · assignee · GPS · severity · desc |
| Kind | Pill | `DES-MOB-INC-KIND` | Hư/Hỏng · Mất · … theo asset |
| Capture | Overlay / peer | — | `IncidentCaptureSheet` · open → `anh-vi-tri` object geo |
| Validation | Banner | `DES-MOB-INC-VALIDATION` | Pattern B |
| GPS deny | Modal | `DES-MOB-GPS-DENY` | deny · không fake |

**Không** gộp: `field-reflect` native peer · `van-de-moi` · `chup-hien-truong` · `camera-tuan` · `#sheet-incident` · feedback góp ý.

## 3. API (mobile BFF — cấm invent path `phan-anh`)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `integration/asset-types` | AssetTypes | **Live** — pick |
| GET | `incident/checklist?assetTypeCode=` | checklist | **Live** — hạng mục |
| GET | `patrol/sessions` | PatrolSessions | **Live** — ca Đang tuần · live-only |
| GET | `gis/streets/search` | Gis | **Live** — reverse street near GPS |
| POST | `incident/incidents` | Incidents.Create | **Live** — Tạo vấn đề |
| POST | `incident/image-marks` | image marks | **Live** — pin sidecar sau create |
| POST/PUT | `files/*` / `ai-vision/uploads` | File / AiVision | via capture · peer `anh-vi-tri` |
| GPS / camera | — | Device | **không** API |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** app `:5101` · invent `api/v1/phan-anh`.

## 4. Sibling (không gộp slug)

| Slug | Quan hệ |
|------|---------|
| `field-reflect` | peer native screen · keep · **không** overwrite |
| `web-rmms-field-reflect` | web done · SSOT UI |
| `incident-create` / `van-de-moi` | cùng `IncidentCreatePage` · route `/van-de/moi` · **OUT** pack |
| `anh-vi-tri` | PhotoRow openCapture · object geo |
| `chup-hien-truong` | VIS detect · **không** gộp |
| `van-de` | list sau tạo |

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-PA-NAV-01 | Native route `/phan-anh` · dual Design · reviewUrl |
| GAP-MOB-PA-SESS-01 | Sessions live-only · fail/empty = empty + toast · **cấm** itemsOrDemo (peer FIELD-SESS-01) |
| GAP-MOB-PA-CHK-01 | Checklist = `GET incident/checklist` · **không** invent checklist CRUD trên slug này |
| GAP-MOB-PA-MEDIA-01 | MediaIds + pins từ capture · File/AiVision peer · SA nếu Signed gap |
| GAP-MOB-PA-GIS-01 | `GET gis/streets/search` · fail = giữ chainage/GPS · **cấm** fake street |
| GAP-MOB-BFF-01 | proxy catch-all · **không** dedicated PhanAnhController |

## Version meta

| Field | Value |
|-------|-------|
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |
| writtenAt | `2026-11-20T06:01:00.000Z` |
| taskId | `task_f567cb26` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T06:32:21.478Z` |
