# Context — tai-san-ai (mobile · Camera AI · detect sheet)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| title | [Mobile] [Tài sản] → Camera AI |
| des | `DES-MOB-TSAI` (Design next) |
| demo | **N/A** (STATUS) · web zones `AA-01`…`AA-09` · peer `#sc-asset-ai` cite only |
| packKind | **`sheet`** · surface `#sc-tai-san-ai` |
| changeScope | `new_page` |
| parent | hub `tai-san` tile «Camera AI» · `go('tai-san-ai')` |
| domain | AiVision × Asset — peer `asset-ai.md` · `web-rmms-asset-ai.md` · **không** overwrite peer |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP AiVision (+ Integration · Patrol) — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/ai-vision/*` · road-routes/search · patrol/sessions |
| peers | `asset-ai.md` · `web-rmms-asset-ai.md` · `tai-san.md` · sibling `tai-san-ai-hitl` · `tai-san-thu-thap` |
| perm | `ai-vision.asset-candidates.create` · (HITL confirm = sibling) |
| route | `/tai-san/ai` · alias `/asset/ai` · BY-URL sheet |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Chụp **TS/thiết bị mới** trên tuyến → upload frame → GPS · RouteId → POST `detect-assets` → Draft ứng viên → push HITL · **cấm** auto vào sổ trên slug này |
| Persona | Tuần đường · Hạt QLĐB |
| Entry | Hub `tai-san` tile Camera AI |
| DoD | Dual `#sc-tai-san-ai` · GPS Acc≤30 · capture · uploads → ImageUrl · POST detect · toast Code · push `tai-san-ai-hitl` · Pattern B · **cấm** invent `api/v1/asset-ai` / `tai-san-ai` · **cấm** Excel · **cấm** mfeStdUrl |

## 2. Zones (`#sc-tai-san-ai` · web AA-*)

| Zone | controlHint | Notes |
|------|-------------|-------|
| `AA-01` | BackButton | → hub `tai-san` |
| title | TopBar | Camera AI |
| `AA-02` | SectionLabel | Chụp tài sản / thiết bị mới |
| `AA-03` | PhotoRow + Camera | `openCapture('tai-san-ai')` · uploads → ImageUrl |
| `AA-04` | Text RO | Lat/Lng · Acc · retry · Pattern B on submit |
| `AA-05` | SearchInput | `GET integration/road-routes/search` · no seed |
| `AA-06` | Text optional | `GET patrol/sessions` |
| `AA-07` | Banner soft | nearby optional |
| `AA-08` | PrimaryButton | Gửi nhận diện · only `detecting` disable |
| `AA-09` | SecondaryButton | Hủy → hub |
| errBanner / toast | Banner / Toast | Pattern B · **cấm** fake 200 |

**OUT on slug:** confirm/dismiss · collect manual · adjust · Excel · invent path · ERP.* · mfeStdUrl.

## 3. API (prefix `mobile-bff/api/v1`)

| Method | Path | In slug? |
|--------|------|----------|
| POST | `ai-vision/uploads/init` (+ PUT object) | yes — ImageUrl |
| POST | `ai-vision/detect-assets` | yes — CTA |
| GET | `integration/road-routes/search` | yes — RouteId |
| GET | `patrol/sessions` | optional |
| GET | `ai-vision/asset-candidates/nearby` | optional |
| confirm/dismiss | `ai-vision/asset-candidates/{id}/…` | **OUT** — `tai-san-ai-hitl` |

## 4. Gaps (PO)

| ID | Default |
|----|---------|
| GAP-MOB-TSAI-NAV-01 | Hub tile → push `#sc-tai-san-ai` |
| GAP-MOB-TSAI-SCR-01 | Sheet AA-* · Design dual + reviewUrl |
| GAP-MOB-TSAI-CAP-01 | PhotoRow · capture slot |
| GAP-MOB-TSAI-GPS-01 | Lat/Lng · Acc≤30 · deny on submit · **cấm** gõ tay |
| GAP-MOB-TSAI-ROUTE-01 | SearchInput live · no seed |
| GAP-MOB-TSAI-MEDIA-01 | uploads → ImageUrl thật · **cấm** mock:// |
| GAP-MOB-TSAI-DET-01 | POST detect · toast · push HITL |
| GAP-MOB-TSAI-HITL-01 | confirm/dismiss = sibling enqueue |
| GAP-MOB-TSAI-VAL-01 | Pattern B · banner `string[]` |
| GAP-MOB-TSAI-TOOL-01 | Excel/toolbar **N/A** |
| GAP-MOB-TSAI-CTX-01 | CTX này · created from peer |
| GAP-MOB-TSAI-SCORE-01 | SCORE % chrome = Design chốt |

## 5. Cấm

- Gộp HITL / collect / cam-patrol trên slug  
- Auto-confirm vào sổ  
- Fake GPS / mock:// ImageUrl / fake detect 200  
- invent controller · ERP.* · mfeStdUrl · Excel · system alert  

<!-- context: tai-san-ai mobile Camera AI · PO 2026-11-20 · peer asset-ai + web-rmms-asset-ai -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T22:46:15.710Z` |
