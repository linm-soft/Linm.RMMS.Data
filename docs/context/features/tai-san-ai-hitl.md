# Context — tai-san-ai-hitl (mobile · HITL sheet · confirm Draft)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| title | [Mobile] [Tài sản] → Xác nhận nhận diện |
| des | `DES-MOB-TSAIH` (Design next) |
| demo | **N/A** (STATUS) · web zones `AA-10`…`AA-14` · peer `#sc-tai-san-ai` cite only |
| packKind | **`sheet`** · surface `#sc-tai-san-ai-hitl` |
| changeScope | `new_page` |
| parent | `tai-san-ai` · sau CTA «Gửi nhận diện» · push `:id` |
| domain | AiVision × Asset — peer `tai-san-ai.md` · `web-rmms-asset-ai.md` · `asset-ai.md` · **không** overwrite peer |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP AiVision — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/ai-vision/asset-candidates/*` |
| peers | `tai-san-ai.md` · `tai-san.md` · `tai-san-thu-thap` · `asset-ai.md` · `web-rmms-asset-ai.md` · P1 `det-hitl` cite only |
| perm | `ai-vision.asset-candidates.confirm` · `ai-vision.asset-candidates.dismiss` (cite BE) |
| route | `/tai-san/ai/hitl/:id` · alias `/asset/ai/hitl/:id` · BY-URL sheet |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet **HITL**: load Draft ứng viên → RO class/route/km/score → pin kéo local → **Xác nhận vào sổ** hoặc **Bỏ qua nhận diện sai** · toast → hub `tai-san` · **cấm** detect/upload/collect trên slug |
| Persona | Tuần đường · Hạt QLĐB |
| Entry | Parent `tai-san-ai` sau detect · `:id` required · guest → login Empty |
| DoD | Dual `#sc-tai-san-ai-hitl` · GET Draft · RO AA-11 · pin AA-12 · confirm/dismiss busy · leave-guard dirty · toast · hub replace · Pattern leave · **cấm** invent hitl controller · Excel · ERP.* · mfeStdUrl |

## 2. Zones (`#sc-tai-san-ai-hitl` · web AA-*)

| Zone | controlHint | Notes |
|------|-------------|-------|
| `AA-10` | BackButton | leave-guard dirty pin → hub `tai-san` |
| title | TopBar | Xác nhận nhận diện · LOOKUP `title.hitl` |
| `AA-11` | ListRow RO ×4 | class · route · km(sectionId) · score SHOW · **không** gate CTA |
| `AA-12` | Map + pin drag | local only · Note `pinLocal` · **không** API pin |
| `AA-13` | PrimaryButton | Xác nhận vào sổ · POST confirm · busy only |
| `AA-14` | DangerButton | Bỏ qua nhận diện sai · POST dismiss · busy only |
| toast / leave | Toast / Modal | **cấm** fake 200 · **cấm** system alert |

**OUT on slug:** detect/upload · collect manual · adjust · list Draft grid · Excel · invent path · ERP.* · mfeStdUrl.

## 3. API (prefix `mobile-bff/api/v1`)

| Method | Path | In slug? |
|--------|------|----------|
| GET | `ai-vision/asset-candidates/{id}` | yes — Draft |
| POST | `ai-vision/asset-candidates/{id}/confirm` | yes — AA-13 · AssetTypeCode=AssetClass · Note pinLocal? |
| POST | `ai-vision/asset-candidates/{id}/dismiss` | yes — AA-14 · Note optional |
| detect / uploads | `ai-vision/detect-assets` · uploads | **OUT** — parent `tai-san-ai` |
| road-assets create | — | **OUT** — `tai-san-thu-thap` |

## 4. Gaps (PO)

| ID | Default |
|----|---------|
| GAP-MOB-TSAIH-NAV-01 | Dual route hitl · leave-guard → hub |
| GAP-MOB-TSAIH-SCR-01 | Sheet AA-10…14 · Design dual + reviewUrl |
| GAP-MOB-TSAIH-LOAD-01 | GET by id · guest Empty · missing empty+retry |
| GAP-MOB-TSAIH-FLD-01 | RO class · route · km · score |
| GAP-MOB-TSAIH-PIN-01 | Map pin local · Note pinLocal · **cấm** invent map API |
| GAP-MOB-TSAIH-CFM-01 | POST confirm · busy only |
| GAP-MOB-TSAIH-DIS-01 | POST dismiss · busy only |
| GAP-MOB-TSAIH-SCORE-01 | Score SHOW RO · **không** gate · Design chrome |
| GAP-MOB-TSAIH-TOOL-01 | Excel/toolbar **N/A** |
| GAP-MOB-TSAIH-CTX-01 | CTX này · created from peer |

## 5. Cấm

- Gộp detect / upload / collect / adjust trên slug  
- Auto-confirm không CTA · fake Draft / fake 200  
- invent controller · ERP.* · mfeStdUrl · Excel · system alert · typed CRUD Kind A–G  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T07:25:00.000Z` |
| taskId | `task_f10b90a6` |
| source | peer `tai-san-ai.md` · `web-rmms-asset-ai.md` · DA control-hint / real-data |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T00:52:14.409Z` |
