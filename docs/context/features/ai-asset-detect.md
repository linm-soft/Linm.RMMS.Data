# AI phát hiện tài sản / thiết bị mới (camera tuần đường) — Feature Context

> **Slug:** `ai-asset-detect` · **Module:** AiVision × Asset × Patrol  
> **Phase:** P1 = GPT-4o Vision online · **P2 = ONNX detector** (class thiết bị TS)  
> **Status:** Demo  
> **SSOT:** [`15-SCREEN-AI-MAP.md`](../15-SCREEN-AI-MAP.md) · [`ai-vision.md`](ai-vision.md) · [`asset.md`](asset.md) · [`patrol.md`](patrol.md)  
> **Host (V1+P2):** [`ai-vision-service.md`](ai-vision-service.md) — **`Linm.RMMS.Vision`** · **cấm** `:5301` sau cutover  
> **Azure OpenAI (đăng ký + checklist):** [`../../plan/ai-asset-detect/azure-openai-register-use.md`](../../plan/ai-asset-detect/azure-openai-register-use.md) · [`AZURE-OPENAI-CHECKLIST.md`](../../plan/ai-asset-detect/AZURE-OPENAI-CHECKLIST.md) — key **chỉ** Vision sau cutover  
> **Demo:** `Linm.RMMS.Demo/public/demo/ai-kd/phat-hien-ts.html`  
> **Khác `ai-vision`:** #3 = hư mặt đường → Vấn đề; **slug này** = nhận diện **TS/thiết bị mới** → bản ghi Asset

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Camera xe tuần đường phát hiện đối tượng **mới** (chưa có trong CSDL) → AI nhận **loại tài sản/thiết bị** → đề xuất / tự tạo bản ghi: **tọa độ** · **loại thiết bị** · **tuyến đường** (+ đoạn/lý trình khi suy ra được) |
| Persona | Tuần đường · Ban QLDA · GIS |
| Nguồn | Stream / frame camera tuần đường (Patrol) · GPS/IMU gắn xe |
| DoD P1 | Adapter Vision · class thiết bị TS · draft Asset + map pin · confirm UI · cost chung budget AiVision |
| DoD P2 | ONNX class TS · dedupe nearby · confidence gate · GPT fallback |

## 2. Design / UI

| Screen | Pattern | Zones | Gắn app |
|--------|---------|-------|---------|
| Feed / clip tuần đường | Full | Video/ảnh · timeline · GPS track | Patrol Giám sát |
| Detect «TS mới» | Slideout / Full | Bbox · class loại TS · confidence · ảnh crop | Overlay Patrol + AiVision |
| Confirm tạo bản ghi | Modal | Loại · tuyến · tọa độ · mã đề xuất · ảnh | → Asset Thu thập |
| List đề xuất AI | Full | Filter tuyến/ngày/loại · status Draft/Confirmed | Asset / Giám sát TS |
| Bản đồ pin mới | Full | Pin màu «AI new» vs TS đã có | GIS · Giám sát TS |

**AI support (bắt buộc trên demo):** badge `AI` + engine P1/P2 trên card hub và header page.

**P1 UI:** «AI online (GPT-4o Vision) — phát hiện thiết bị mới».  
**P2 UI:** badge `modelVersion` · phân biệt online fallback.

**Mock data:** 3 đề xuất (biển báo, hộ lan đoạn, cột Km) + 1 duplicate nearby (cảnh báo không tạo trùng).

## 3. API

| Method | Path | Mô tả |
|--------|------|-------|
| GET | `/api/v1/ai-vision/asset-candidates` | List paged + filters (search · route · class · status · dates) |
| GET | `/api/v1/ai-vision/asset-candidates/init-data` | LOOKUP_STATIC assetClass/status/engine |
| GET | `/api/v1/ai-vision/asset-candidates/{id}` | GetById (XCO) |
| POST | `/api/v1/ai-vision/asset-candidates` | Create / Copy Draft |
| PUT | `/api/v1/ai-vision/asset-candidates/{id}` | Update Draft |
| DELETE | `/api/v1/ai-vision/asset-candidates/{id}` | Soft-delete Draft |
| POST | `/api/v1/ai-vision/detect-assets` | 1 frame → candidates (**stub P1**) |
| POST | `/api/v1/ai-vision/detect-assets/batch` | Batch theo chuyến tuần đường |
| GET | `/api/v1/ai-vision/asset-candidates/nearby` | Haversine nearby (demo 25 m) |
| POST | `/api/v1/ai-vision/asset-candidates/{id}/confirm` | Tạo Asset (`source=ai-asset-detect`) |
| POST | `/api/v1/ai-vision/asset-candidates/{id}/dismiss` | False positive |

Lookups (reuse): Integration `road-routes/search` · `asset-types/search` (gồm `ITS_CAMERA`) · Asset `road-assets` (map pins).

Adapter: `IAssetDetector` → P1 stub / GPT · P2 `OnnxAssetDetector` (DEFER real model).

**Payload tối thiểu (candidate):** `assetClass` · `score` · `bboxJson` · `lat`/`lng` · `routeId` · `routeLabel?` · `sectionId?` · `imageUrl` · `patrolTripId` · `modelVersion` · `engine`.

## 4. Database

| Entity / table | Notes |
|----------------|-------|
| `ai_vision.asset_candidates` | class, score, geom Point, routeId, status Draft/Confirmed/Dismissed, modelVersion |
| Asset (theo type) | Tạo khi Confirm — reuse `asset.md` entities |
| Link | `source=ai-asset-detect` · `candidateId` trên AssetHistory / meta |

Dedupe: `nearby` cùng class trong bán kính cấu hình (demo JS **25 m** Haversine) → cảnh báo, không auto-create.  
**Prod ITS SSOT:** bán kính **10 m** PostGIS (`ST_DWithin` geography) — xem [`../16-ITS-TRAFFIC-OBJECT-DETECTION-DESIGN.md`](../16-ITS-TRAFFIC-OBJECT-DETECTION-DESIGN.md) · feature [`its-traffic-detect.md`](its-traffic-detect.md).

## 5. Events

| Event | Consumer |
|-------|----------|
| `asset.candidate.detected` | Notification · GIS overlay |
| `asset.created` (sau confirm) | Gis · Asset list |

## 6. Gaps

| ID | Default |
|----|---------|
| GAP-F-AAD-01 Taxonomy class thiết bị vs 10 class mặt đường | Taxonomy **riêng** (biển báo, hộ lan, cột Km/H, đèn, camera ITS, …) — không trộn class ổ gà |
| GAP-F-AAD-02 Auto-create vs bắt buộc Confirm | P1 = **Confirm bắt buộc** · P2 xem xét auto khi score ≥ ngưỡng + không nearby |
| GAP-F-AAD-03 Dataset thiết bị TS | OUT P1 train · dùng GPT; P2 dataset riêng — **SSOT train/gim/mất + license P2-A:** [`its-traffic-detect.md`](its-traffic-detect.md) §8–§12 |

## 7. Demo checklist

- [x] Frame/camera mock → bbox + **loại thiết bị** rõ
- [x] Hiển thị tọa độ + tuyến đường trên candidate
- [x] Confirm → bản ghi Asset draft (fake) trên list/map
- [x] Cảnh báo duplicate nearby
- [x] Badge AI support · P1 online · không hứa mAP local P1
- [x] Phân biệt rõ với `ai-vision` (hư mặt đường → Vấn đề)
- [x] Search list + Create/Edit/View/Copy form pair (ACTION WORK GATE)
- [x] Leaflet map pin «AI new» vs TS đã có
- [x] Dev catalog `/dev` · `demoCatalog` · badge run

**Demo path:** `Linm.RMMS.Demo/public/demo/ai-kd/phat-hien-ts.html`  
**Control-map:** `_raw/legacy-govone/demo-maps/ai-asset-detect-control-map.md`  
**Actions:** `_raw/legacy-govone/demo-maps/ai-asset-detect-actions.md`  
**sourceKind:** synthetic (docs + feature SSOT; không clone chrome GOVOne; suy luận UI từ product docs)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `design` | `await_confirm` | `2026-11-27T17:05:00.552Z` |
| mobile | — | — | — |
