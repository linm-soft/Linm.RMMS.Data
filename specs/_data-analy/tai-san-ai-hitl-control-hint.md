# Control hint — tai-san-ai-hitl (sheet · HITL `/tai-san/ai/hitl/:id`)

| | |
|---|---|
| feature | `tai-san-ai-hitl` |
| title | Xác nhận nhận diện |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · BY-URL) |
| changeScope | `new_page` (native greenfield · web `AssetAiHitlPage` SSOT · **cấm** typed CRUD invent) |
| status | **done** |
| taskId | `task_bb90ba95` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zones `AA-10`…`AA-14` · peer detect `#sc-tai-san-ai` |
| ctx | **MISSING** `docs/context/features/tai-san-ai-hitl.md` — cite peer `tai-san-ai.md` · `web-rmms-asset-ai.md` · `asset-ai.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetAi/AssetAiHitlPage.tsx` |
| webRoute | `/tai-san/ai/hitl/:id` · alias `/asset/ai/hitl/:id` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `tai-san-ai-hitl` · sheet |
| urlMap | `GET/POST ai-vision/asset-candidates/{id}` · `…/confirm` · `…/dismiss` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T00:25:00.000Z` |
| thisAction | **Sheet HITL** only · load Draft · RO fields · pin local · confirm → sổ · dismiss → bỏ · **cấm** detect/upload/collect trên slug |
| parent | `tai-san-ai` · sau CTA «Gửi nhận diện» · `?id=` / `:id` |
| peer | `tai-san-ai` · `tai-san` · `tai-san-thu-thap` · `asset-ai` · `web-rmms-asset-ai` · P1 `det-hitl` cite only |

**Cấm:** invent `api/v1/tai-san-ai-hitl` / `asset-ai` · Finance `api/v1/assets` create ngoài confirm · ERP.* · Domains/Master · mfeStdUrl · Excel/export · gộp detect/upload/cam-patrol · fake candidate · auto-confirm không CTA · system alert · ship demo rows khi BFF OK · typed CRUD Kind A–G.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech |
| [`tai-san-ai-hitl-bff-endpoints.md`](tai-san-ai-hitl-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`tai-san-ai-hitl-real-data.md`](tai-san-ai-hitl-real-data.md) | 6b bind §A–§F |
| [`tai-san-ai-hitl-action-tree.md`](tai-san-ai-hitl-action-tree.md) | 7 tree + share/reuse |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetAiHitlPage.tsx` · `AA-10`…`AA-14` · pin local · busy gate |
| Lookup | `lookupStatic.ts` · `ASSET_AI_LOOKUP_STATIC` · title.hitl / hitl.* / action.confirm|dismiss |
| Paths | entry từ `tai-san-ai` · back → hub `tai-san` (replace sau ok) |
| Peer CTX | `tai-san-ai.md` · `web-rmms-asset-ai.md` · `asset-ai.md` |
| BE | `AiVisionAssetCandidates` · Confirm/Dismiss · GetById · DOMAIN-MAP AiVision |
| BFF | `Linm.RMMS.Mobile.Bff` proxy `mobile-bff/api/v1` |
| DOMAIN-MAP | AiVision · **cấm ERP.*** |

## § Tab / toolbar index (pack sheet)

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | HITL sheet | `AA-10`…`AA-14` | confirm Draft |
| — | In-page tabs | `tabs: none` | entry từ detect |
| — | Filter bar | `filter: none` | — |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native) | New (BY-URL + AssetAiHitlPage + AiVision) | Surface |
|----|------------------|-------------------------------------------|---------|
| GAP-MOB-TSAIH-NAV-01 | stub / chưa route | Dual `/tai-san/ai/hitl/:id` · back leave-guard → hub | entry |
| GAP-MOB-TSAIH-SCR-01 | — | Sheet AA-10…14 · Design dual + reviewUrl | screen |
| GAP-MOB-TSAIH-LOAD-01 | — | GET `asset-candidates/{id}` · guest Empty · missing empty | bind |
| GAP-MOB-TSAIH-FLD-01 | — | RO class · route · km(sectionId) · score | AA-11 |
| GAP-MOB-TSAIH-PIN-01 | — | Map pin kéo local · **không** endpoint mới · note pinLocal | AA-12 |
| GAP-MOB-TSAIH-CFM-01 | — | POST `…/confirm` · AssetTypeCode=AssetClass · busy only | AA-13 |
| GAP-MOB-TSAIH-DIS-01 | — | POST `…/dismiss` · optional Note · busy only | AA-14 |
| GAP-MOB-TSAIH-SCORE-01 | — | Score SHOW RO · **không** gate CTA · Design chốt chrome | AA-11 |
| GAP-MOB-TSAIH-TOOL-01 | — | export/toolbar Excel **N/A** | pack |
| GAP-MOB-TSAIH-CTX-01 | CTX slug MISSING | PO tạo `tai-san-ai-hitl.md` từ peer | meta |

**OUT:** detect/upload · collect manual · adjust · list Draft grid · invent path · ERP.* · mfeStdUrl · typed CRUD.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | soft | pin seed từ candidate Lat/Lng · drag local · **không** device GPS gate P1 |
| Camera | n/a | ảnh RO từ `ImageUrl` optional Design |
| Map | **yes** | clip map · draggable pin · **cấm** invent map API |
| Offline | yes | load/confirm fail → toast · **cấm** fake 200 |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer GET/POST |

## controlHint — `#sc-tai-san-ai-hitl` (`DES-MOB-TSAIH` Design next)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| navBack `AA-10` | (back) | BackButton | 16 | `LinmTopBar` | leave-guard nếu dirty pin · → hub `tai-san` |
| title | Xác nhận nhận diện | TopBar title | 17 | `LinmTopBar` | LOOKUP `title.hitl` |
| loading | Đang tải… | Loading | 13–16 | indicator | GET by id |
| guest | Đăng nhập… | EmptyChrome | — | Empty | **không** GET |
| missing | Không tải bản nháp… | Empty + retry | — | Empty | reload GET |
| class `AA-11` | Loại đề xuất / {AssetClass} | ListRow RO | 13 / ≥16 | `LinmListRow` | bind GET |
| route `AA-11` | Tuyến / {RouteLabel\|RouteId} | ListRow RO | 13 / ≥16 | `LinmListRow` | |
| km `AA-11` | Km / {SectionId} | ListRow RO | 13 / ≥16 | `LinmListRow` | web = sectionId |
| score `AA-11` | Độ tin cậy / {Score}% | ListRow / pill RO | 13 / ≥16 | | SHOW · **không** gate · SCORE-01 |
| pinMap `AA-12` | Ghim vị trí vật thể | Map + draggable pin | — | map kit | local only |
| pinHint | lat · lng · hint | Caption | 13 | | dirty → leave modal |
| btnConfirm `AA-13` | Xác nhận vào sổ | PrimaryButton | 16 | `LinmPrimaryButton` | POST confirm · disable `busy` |
| btnDismiss `AA-14` | Bỏ qua nhận diện sai | DangerButton | 16 | danger secondary | POST dismiss · disable `busy` |
| toastOkConfirm | Đã xác nhận vào sổ | Toast | 13–16 | `LinmToast` | → hub replace |
| toastOkDismiss | Đã bỏ qua ứng viên | Toast | 13–16 | `LinmToast` | → hub replace |
| toastErr | (lỗi) | Toast | 13–16 | `LinmToast` | **cấm** fake ok |
| leaveModal | Huỷ thay đổi? | Modal | 17/13 | in-app | dirty pin · **cấm** system alert |

## Fields (bind · dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| id | (candidate id) | Hidden / route | * | `:id` | missing → empty |
| assetClass | Loại đề xuất | Text RO | * | GET | → confirm `AssetTypeCode` |
| routeLabel | Tuyến | Text RO | | GET | fallback RouteId |
| sectionId | Km | Text RO | | GET | web Km row |
| score | Độ tin cậy | Text/pill RO | | GET | format % · không gate |
| lat/lng | pin | Map pin | | GET → local | drag dirty |
| imageUrl | (ảnh) | Image optional | | GET | Design |
| note | (pinLocal=…) | Hidden write | | local pin | confirm/dismiss body |
| export / typed CRUD / detect | — | **OUT** | | — | **cấm invent** |

## Không có trên slug (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Detect `/tai-san/ai` | parent `tai-san-ai` |
| Upload / camera | parent detect |
| Thu thập thủ công | `tai-san-thu-thap` |
| Adjust / list | siblings |
| Excel / export | web **không** |
| invent confirm controller | live AiVision |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|-----|----------|
| shell title hitl | TopBar | `LinmTopBar` |
| `AA-11` hitlMeta | RO rows | ListRow group |
| `AA-12` mapCard | map + pin | map kit + locate |
| `AA-13` confirm | primary CTA | `LinmPrimaryButton` |
| `AA-14` dismiss | danger CTA | danger button |
| LeaveConfirmModal | leave | in-app modal |
| toast | toast | `LinmToast` |

## UNCLEAR

**none** trên path GetById + confirm/dismiss live. Open Q = SCORE chrome · map kit dual · CTX MISSING = PO · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | Entry từ detect · GET Draft · RO AA-11 · pin AA-12 · confirm/dismiss · toast · hub |
| Gaps | NAV/SCR/LOAD/FLD/PIN/CFM/DIS/SCORE/TOOL/CTX |
| OUT | invent path · ERP.* · mfeStdUrl · gộp detect · Excel · typed CRUD |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | `2026-11-20T00:25:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-hitl-control-hint-20261120 |
| taskId | `task_bb90ba95` |
| ctxHash | peer-cite (CTX MISSING) |
| demoHash | N/A |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
