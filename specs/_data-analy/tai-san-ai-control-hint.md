# Control hint — tai-san-ai (sheet · Camera AI `/tai-san/ai`)

| | |
|---|---|
| feature | `tai-san-ai` |
| title | Camera AI |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native greenfield · web `AssetAiDetectPage` SSOT) |
| status | **done** |
| taskId | `task_403daf85` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zones `AA-01`…`AA-09` · peer mobile `#sc-asset-ai` |
| ctx | **MISSING** `docs/context/features/tai-san-ai.md` — cite peer `asset-ai.md` · `web-rmms-asset-ai.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetAi/AssetAiDetectPage.tsx` |
| webRoute | `/tai-san/ai` · alias `/asset/ai` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `tai-san-ai` · sheet |
| urlMap | `POST /ai-vision/detect-assets` · uploads · candidates · road-routes/search |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T05:10:00.000Z` |
| thisAction | **Sheet detect** only · capture · GPS · RouteId · upload · POST detect-assets → Draft → push HITL · **cấm** confirm/dismiss trên slug này |
| parent | hub `tai-san` tile Camera AI |
| peer | `tai-san-ai-hitl` · `tai-san-thu-thap` · `tai-san` · `asset-ai` (P1 peer) · `web-rmms-asset-ai` |

**Cấm:** invent `api/v1/asset-ai` / `api/v1/tai-san-ai` · Finance `api/v1/assets` · ERP.* · Domains/Master · mfeStdUrl · Excel/export · auto vào sổ · gộp collect/HITL/cam-patrol · fake GPS · `mock://` ImageUrl · gõ tay lat/lng · system alert · ship demo rows khi BFF OK.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech |
| [`tai-san-ai-bff-endpoints.md`](tai-san-ai-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`tai-san-ai-real-data.md`](tai-san-ai-real-data.md) | 6b bind §A–§F |
| [`tai-san-ai-action-tree.md`](tai-san-ai-action-tree.md) | 7 tree + share/reuse |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetAiDetectPage.tsx` · `AA-01`…`AA-09` · Pattern B · SearchInput route |
| Lookup | `lookupStatic.ts` · `ASSET_AI_LOOKUP_STATIC` · `useFormOptions` |
| Paths | hub `/tai-san` · HITL `/tai-san/ai/hitl/:id` |
| Peer CTX | `asset-ai.md` · `web-rmms-asset-ai.md` · `ai-asset-detect.md` |
| BE | `AiVisionDetectAssetsController` · uploads · candidates · Integration · Patrol |
| BFF | `Linm.RMMS.Mobile.Bff` proxy `mobile-bff/api/v1` |
| DOMAIN-MAP | AiVision (+ Integration · Patrol) · **cấm ERP.*** |

## § Tab / toolbar index (pack sheet)

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Detect sheet | `AA-01`…`AA-09` | Camera AI form |
| — | In-page tabs | `tabs: none` | shell Tab home only |
| — | Filter bar | `filter: none` | — |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native) | New (BY-URL + AssetAiDetectPage + AiVision) | Surface |
|----|------------------|---------------------------------------------|---------|
| GAP-MOB-TSAI-NAV-01 | stub / chưa route | Dual `/tai-san/ai` · back → `tai-san` | entry |
| GAP-MOB-TSAI-SCR-01 | — | Sheet AA-* · Design dual + reviewUrl | screen |
| GAP-MOB-TSAI-CAP-01 | — | PhotoRow · `openCapture('tai-san-ai')` · AA-03 | camera |
| GAP-MOB-TSAI-GPS-01 | — | GPS RO · Acc≤30 · deny báo lúc submit (Pattern B) · **cấm** gõ tay | gps |
| GAP-MOB-TSAI-ROUTE-01 | — | SearchInput · `GET integration/road-routes/search` · no seed | search |
| GAP-MOB-TSAI-MEDIA-01 | — | uploads init+object → `ImageUrl` thật · **cấm** mock:// | media |
| GAP-MOB-TSAI-DET-01 | — | POST `ai-vision/detect-assets` · bind class/score | CTA |
| GAP-MOB-TSAI-HITL-01 | — | push `tai-san-ai-hitl` · confirm/dismiss **OUT** | sibling |
| GAP-MOB-TSAI-VAL-01 | — | Pattern B · banner `string[]` · CTA chỉ khóa lúc `detecting` | form |
| GAP-MOB-TSAI-TOOL-01 | — | export/toolbar Excel **N/A** | pack |
| GAP-MOB-TSAI-CTX-01 | CTX slug MISSING | PO tạo `tai-san-ai.md` từ peer | meta |

**OUT:** HITL confirm/dismiss UI · collect manual · adjust · list/detail · cam-patrol defect · Excel · invent path · ERP.* · mfeStdUrl.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | Lat/Lng * · Acc≤30 · deny/poor → báo khi bấm detect · **cấm** fake · BE reject 0,0 |
| Camera | **yes** | Capture slot `tai-san-ai` · PhotoRow · upload → detect |
| Offline | yes | fail → toast/banner · **cấm** fake 200 |
| Map | n/a | không embed map trên detect |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer upload/detect |

## UI control — `#sc-tai-san-ai` (native dual · web AA-*)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| navBack `AA-01` | Quay lại / Tài sản | BackButton | 16 | `LinmTopBar` | → hub `tai-san` |
| title | Camera AI | TopBar title | 17 | `LinmTopBar` | LOOKUP |
| section `AA-02` | Chụp tài sản / thiết bị mới | SectionLabel | **13** | | |
| photos `AA-03` | (ảnh) | PhotoRow | — | | local → upload |
| addPhoto | (camera) | CameraButton | — | `#i-camera` | `openCapture('tai-san-ai')` |
| gps `AA-04` | Vị trí định vị | Text RO * | ≥16 | | Lat/Lng · Acc · retry |
| route `AA-05` | Tuyến đường | **SearchInput** * | ≥16 | | road-routes/search · no seed · thiếu→`--` |
| patrolTrip `AA-06` | Ca tuần (optional) | Text/Select | ≥16 | | GET `patrol/sessions` |
| nearbyWarn `AA-07` | Cảnh báo gần | Banner soft | 13–16 | | GET nearby optional |
| btnSend `AA-08` | Gửi nhận diện | PrimaryButton | ≥16 | | POST detect · chỉ `detecting` disable |
| btnCancel `AA-09` | Hủy | SecondaryButton | ≥16 | | → hub |
| errBanner | (lỗi validate) | BannerDanger `string[]` | 13–16 | | Pattern B |
| toastOk | Đã gửi nhận diện · {Code} | Toast | 13–16 | | after 200 |
| toastErr | (lỗi mạng / 422) | Toast | 13–16 | | **cấm** fake ok |
| guestGate | Đăng nhập… | Empty + CTA | ≥16 | | → login |

### Entry (parent — không control riêng slug)

| Field | VN | controlHint | Kit | Notes |
|-------|----|-------------|-----|-------|
| tileAI | Camera AI | HubTile | `LinmHubTile` | hub `tai-san` · `go('tai-san-ai')` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Camera AI | Text | * | LOOKUP | shell |
| photos | Ảnh | PhotoRow | * | local → uploads | ImageUrl |
| lat/lng | Vị trí | Text RO | * | geolocation | Acc≤30 on submit |
| route | Tuyến đường | SearchInput | * | GET road-routes → `RouteId` | no seed |
| patrolTrip | Ca tuần | Text | | GET sessions | optional |
| btnSend | Gửi nhận diện | Button | * | POST detect-assets | Pattern B |
| btnCancel | Hủy | Button | | nav hub | |
| Excel / export | — | **OUT** | | — | **cấm invent** |
| confirm/dismiss | — | **OUT** | | — | peer `tai-san-ai-hitl` |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|-----|----------|
| top bar AA-01 | back + title | `LinmTopBar` |
| section AA-02 | section | SectionLabel |
| photo AA-03 | PhotoRow | camera slot |
| gps AA-04 | RO text | GPS row |
| route AA-05 | SearchInput | phone search |
| trip AA-06 | optional | caption/select |
| nearby AA-07 | soft warn | banner |
| CTA AA-08/09 | primary/secondary | buttons |
| errBanner | Pattern B | danger list |
| guest | empty | login CTA |

## UNCLEAR

**none** trên path detect-assets + uploads live. CTX slug MISSING = GAP-MOB-TSAI-CTX-01 cho PO · **không** block DoR analy. SCORE % chrome = Design.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | Hub → Camera AI · GPS · capture · upload · POST detect thật · đề xuất · push HITL |
| Gaps | NAV · MEDIA · GPS · ROUTE · DET · HITL · VAL · CTX |
| OUT | invent path · ERP.* · mfeStdUrl · confirm trên slug · Excel · collect |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T05:10:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-control-hint-20261120 |
| ctxContentHash | sha256:peer-asset-ai+web-rmms-asset-ai-20261120 |
| demoContentHash | n/a |
| taskId | `task_403daf85` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
