# Real-data bind — tai-san-ai-hitl

| | |
|---|---|
| feature | `tai-san-ai-hitl` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy AiVision asset-candidates GetById + confirm + dismiss |
| taskId | `task_bb90ba95` |
| demo | **N/A** · web AA-10…14 + peer `tai-san-ai` / `web-rmms-asset-ai` SSOT |

Skill: real-data-bind · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `AiVisionAssetCandidates` · `GetById` · `AssetCandidateDto` | missing → Empty + retry | Toast load fail · **cấm** fake Draft |
| `api` | `ConfirmAsync` · `ConfirmAssetCandidateRequest` | AssetClass empty → block | Toast · giữ sheet |
| `api` | `DismissAsync` · `DismissAssetCandidateRequest` | — | Toast · giữ sheet |
| `local` | map pin drag | no pin → confirm Note omit | — |
| `demo` | N/A · web Hitl UI-only | **không** SSOT ship khi live OK | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| id | (id) | Hidden | — | route `:id` | path | yes | yes |
| class `AA-11` | Loại đề xuất | ListRow RO | asset-class | GET by id | display · → `AssetTypeCode` | yes | yes |
| route `AA-11` | Tuyến | ListRow RO | — | GET | display | yes | yes |
| km `AA-11` | Km | ListRow RO | — | GET `SectionId` | display | yes | yes |
| score `AA-11` | Độ tin cậy | ListRow/pill RO | — | GET `Score` | display | yes | yes |
| pin `AA-12` | Ghim vị trí | Map pin | — | GET Lat/Lng → local | Note pinLocal | yes | yes |
| btnConfirm `AA-13` | Xác nhận vào sổ | PrimaryButton | — | POST confirm | AssetTypeCode · Note | yes | yes |
| btnDismiss `AA-14` | Bỏ qua nhận diện sai | DangerButton | — | POST dismiss | Note optional | yes | yes |
| toastOk / toastErr | (result) | Toast | — | after 200/fail | — | yes | yes |
| leaveModal | Huỷ thay đổi? | Modal | — | dirty pin | local | yes | yes |

§B path **khớp** `tai-san-ai-hitl-bff-endpoints.md` — **không** invent hitl controller.

## §C — Catalog

| catalogKind | search/list API | seed/import | Cấm |
|-------------|-----------------|-------------|------|
| asset-class | từ Draft `AssetClass` (confirm code) | `ai_vision.asset_candidates` | Hardcode «Cống» khi API OK |
| — | optional init-data | LookupOptionDto | Demo rows làm nguồn khi BFF OK |

## §D — Map / vẽ

`map: pin` trên HITL — kéo local · **không** endpoint mới · Note mang `pinLocal`. **Cấm** invent map write API. Detect parent = `map: none`.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Open HITL | nav detect | after detect | GET `{id}` | AA-10…11 |
| Guest | no token | — | — | Empty login |
| Pin dirty | drag | user | — | leave-guard |
| Confirm | CTA | user | POST confirm | toast · hub |
| Dismiss | CTA | user | POST dismiss | toast · hub |
| Busy | either CTA | UI | — | disable cả 2 CTA |
| Detect / upload | — | — | — | **OUT** — parent |
| Manual road-assets | — | — | POST road-assets | **OUT** — thu-thap |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD load·RO·pin·confirm/dismiss · GAP CTX/SCORE/map kit |
| Design | dual AA-10…14 · SCORE SHOW · leave modal · reviewUrl |
| SA | giữ candidates confirm/dismiss · **cấm** ERP.* · Step 4b N/A |
| Dev iOS+Android | cùng §B · prefix mobile-bff · BY-URL sheet |

## § Delta Current vs New (real-data)

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-TSAIH-NAV-01 | stub | Nav hitl + leave |
| GAP-MOB-TSAIH-LOAD-01 | — | GET by id |
| GAP-MOB-TSAIH-CFM-01 | — | POST confirm → sổ |
| GAP-MOB-TSAIH-DIS-01 | — | POST dismiss |
| GAP-MOB-TSAIH-PIN-01 | — | pin local · Note |
| GAP-MOB-TSAIH-SCORE-01 | — | SHOW RO · không gate |

## § Cấm

- Fake Draft / fake confirm 200  
- Invent mobile-only path  
- Bind `mfeStdUrl`  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Detect/upload trên slug → **GAP-MOB-ACT-02**  
- Excel/export · gộp collect / cam-patrol  
- Pin → invent GPS POST  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | `2026-11-20T00:25:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-hitl-real-data-20261120 |
| taskId | `task_bb90ba95` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
