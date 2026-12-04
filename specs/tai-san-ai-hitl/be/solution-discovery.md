# SA — Solution — tai-san-ai-hitl (mobile sheet HITL)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| title | [Mobile] HITL xác nhận ứng viên AI · BY-URL `/tai-san/ai/hitl/:id` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_532ca7a1`) |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design confirm) |
| formPattern | **HITL sheet** · GET Draft · RO class/route/km/score · pin local drag · POST confirm\|dismiss · busy gate · leave-guard dirty pin |
| stack | `native_dual` |
| Feature Kind | **sheet HITL** · BY-URL `/tai-san/ai/hitl/:id` · web `AssetAiHitlPage` AA-10…14 SSOT · **cấm** invent hitl controller · typed CRUD · Excel |
| domain | **AiVision** AssetCandidates GetById / Confirm / Dismiss · **không** ERP · **không** Finance create ngoài confirm |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy |
| peer | cite `tai-san-ai` / web `AssetAiHitlPage` · **cấm** overwrite peer |
| prior · design | **confirmed** · dual `#sc-tai-san-ai-hitl` · SCORE **SHOW** pill · MapKit/GMaps · `real_view_parity=v1` · `task_51c9a476` |
| prior · po | **confirmed** · `po/requirement.md` · CTX closed · `task_f10b90a6` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ai-hitl-*.md` · BFF live GetById/confirm/dismiss · `task_bb90ba95` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| versionGate | `ok` |
| taskId | `task_532ca7a1` |
| confirmedBy | agent autoApprove · `task_532ca7a1` |
| updatedAt | `2026-11-20T07:35:00.000Z` |
| thisAction | **Sheet HITL** only · load Draft → confirm\|dismiss → toast → hub `tai-san` replace · pin local Note · **không** detect/upload · **không** invent map API |

**Cấm:** invent `api/v1/tai-san-ai-hitl` / hitl controller · invent DTO fork · Excel/export · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` · DbContext trên BFF · detect/upload on slug · miss / road-assets on CTA · invent GPS write API · fake 200 offline · native alert · WebView HTML · Write MFE/native ở SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite peer · SCORE gate CTA · hardcode Draft khi BFF live.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (HITL = **no invent offline queue** · fail → toast).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | AiVision AssetCandidates GetById + Confirm + Dismiss (+ optional InitData) |
| API host | `RMMS.Service.Api` AiVision — **DONE** live · **không** endpoint mới |
| BFF mobile | `MobileApiProxyController` catch-all · rewrite `ai-vision/*` |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` · confirm tạo sổ qua domain ConfirmAsync |
| Out of pack | parent detect `tai-san-ai` · list/create road-assets · miss · uploads · invent map GPS API |

### Route decision

| | Choice |
|--|--------|
| Slug | `tai-san-ai-hitl` → **sheet** · zones AA-10…AA-14 · `#sc-tai-san-ai-hitl` · guestGate · leave dirty pin · SCORE SHOW |
| App prefix | `mobile-bff/api/v1` |
| App paths | `GET ai-vision/asset-candidates/{id}` · `POST …/{id}/confirm` · `POST …/{id}/dismiss` · optional `GET …/init-data` |
| Step 4b | **N/A** — candidates confirm/dismiss **DONE** · **cấm** migration @ SA |
| Rationale | Live BFF AiVision AssetCandidates đủ HITL sheet — **cấm** invent hitl controller |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Load Draft | GET `ai-vision/asset-candidates/{id}` | bind AA-11 · expect Draft · empty → Empty |
| Confirm | POST `…/{id}/confirm` | `AssetTypeCode`=AssetClass trim · Note `pinLocal=` |
| Dismiss | POST `…/{id}/dismiss` | Note optional |
| Pin | local MapKit/GMaps | **không** API · seed Lat/Lng · drag → dirty |
| SCORE | Design SHOW pill RO `{Score}%` | **không** gate CTA · GAP-MOB-TSAIH-SCORE-01 |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Kit | LinmTopBar · LinmListRow · MapKit/GMaps · Primary/Danger · Toast · Empty · LeaveModal · TabBar | Design `kit_missing_confirm=implement_kit` |
| Peer | `tai-san-ai` detect + web AssetAiHitlPage | **keep separate** · **cấm** overwrite |
| Nav | entry parent after detect · `:id` required · success → hub `tai-san` replace | leave-guard → `tai-san` |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| Auth | guest → Empty + Đăng nhập · **không** load/confirm | local `hasAccessToken` | sa-implement-gates | guestGate |
| Load | GET Draft · bind RO rows + score pill · seed pin | `asset-candidates/{id}` | api-endpoint | LOAD-01 · empty/err → Empty/toast |
| SCORE chrome | **SHOW** pill RO · **không** gate CTA | — | design | SCORE-01 closed |
| Pin | MapKit iOS · GMaps Android · drag local · Note pinLocal | device map | — | PIN-01 · **cấm** invent API |
| Confirm | busy only · AssetTypeCode=AssetClass · empty class → toast block | `…/confirm` | api-endpoint | CFM-01 · keep sheet on fail |
| Dismiss | busy only · Note optional | `…/dismiss` | api-endpoint | DIS-01 |
| Busy gate | disable CTA pair while POST in-flight | local | formPattern HITL | **cấm** double submit |
| Leave dirty | modal DES copy khi pin moved · Ở lại / Thoát | local | — | **cấm** native alert |
| Offline | toast error · **cấm** fake 200 · **cấm** invent outbox queue P1 | — | offline-sync | HITL once |
| Step 4b | **skip** role SA · endpoints DONE | — | — | **cấm** migration here |
| Detect/upload | OUT slug · parent `tai-san-ai` | — | — | **cấm** on HITL |

---

## API contract (app paths · no prefix repeat)

| Method | Path | Zone | Body / query | Response use |
|--------|------|------|--------------|--------------|
| GET | `ai-vision/asset-candidates/{id}` | AA-11 | route `:id` | `AssetCandidateDto` bind RO + seed pin |
| POST | `ai-vision/asset-candidates/{id}/confirm` | AA-13 | `ConfirmAssetCandidateRequest` | toast «Đã xác nhận vào sổ» · hub replace |
| POST | `ai-vision/asset-candidates/{id}/dismiss` | AA-14 | `DismissAssetCandidateRequest` | toast «Đã bỏ qua ứng viên» · hub replace |
| GET | `ai-vision/asset-candidates/init-data` | opt | — | class labels · ignore fail |
| — | pin drag | AA-12 | local only | Note `pinLocal={lat},{lng}` on confirm |

### GET → `AssetCandidateDto` (AA-11)

| Wire | UI |
|------|-----|
| `Id` | route `:id` |
| `Code` | optional caption |
| `AssetClass` | Loại đề xuất · → confirm `AssetTypeCode` |
| `Score` | pill `{Score}%` SHOW |
| `RouteLabel` · `RouteId` | Tuyến RO |
| `SectionId` | Km row RO |
| `Lat` · `Lng` | seed pin |
| `ImageUrl` | optional image |
| `Status` | expect Draft |

### POST confirm — `ConfirmAssetCandidateRequest`

| Field | Required | UI | Notes |
|-------|----------|-----|-------|
| `AssetTypeCode` | **yes** | = `AssetClass` trim | empty → toast block · **không** invent picker P1 |
| `Name` | no | — | P1 skip |
| `Note` | no | pinLocal if moved/seed | `pinLocal={lat},{lng}` |

### POST dismiss — `DismissAssetCandidateRequest`

| Field | Required | UI | Notes |
|-------|----------|-----|-------|
| `Note` | no | optional | `dismiss pinLocal=…` |

### Errors

| Case | UI |
|------|-----|
| 4xx/5xx / offline | toast err · giữ sheet · **cấm** fake ok |
| empty AssetClass on confirm | toast block · no POST |
| guest | Empty + login · no API |

---

## Native dual · offline / GPS

| Topic | Decision |
|-------|----------|
| Platforms | iOS + Android same BFF paths · dual proto reviewUrl locked |
| Map | iOS **MapKit** · Android **GMaps** · draggable pin · GAP-MOB-TSAIH-PIN-01 |
| GPS write | **không** — pin local only · Note carries coords |
| Offline | no invent queue · toast · retry user |
| Auth headers | Bearer · `X-Company-Id` · `X-Timezone` |
| Success nav | hub `tai-san` **replace** (not back to detect) |

---

## TL task hints (ids only · TL expands)

| Id | Scope |
|----|-------|
| NAV | route `/tai-san/ai/hitl/:id` · guestGate · success replace hub |
| SCR | `#sc-tai-san-ai-hitl` · AA-10…14 · Empty/loading |
| LOAD | GET Draft bind |
| FLD | RO ListRow class/route/km |
| SCORE | SHOW pill · no gate |
| PIN | MapKit/GMaps · dirty leave |
| CFM | POST confirm · busy |
| DIS | POST dismiss · busy |

---

## Confirm gate

| Check | Result |
|-------|--------|
| Design confirmed + SCORE SHOW + MapKit/GMaps | **PASS** |
| BFF GetById/confirm/dismiss live · Step 4b N/A | **PASS** |
| No invent controller / ERP.* / mfeStdUrl | **PASS** |
| autoApprove ON → `solution_confirm=approve` | **PASS** |
| DoR SA | **PASS** · handoff TL |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T07:35:00.000Z` |
| versionGate | ok |
| contentHash | sha256:tai-san-ai-hitl-solution-20261120 |
| taskId | `task_532ca7a1` |
| priorHash | sha256:tai-san-ai-hitl-control-hint-20261120 · sha256:tai-san-ai-hitl-bff-endpoints-20261120 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=ok -->
