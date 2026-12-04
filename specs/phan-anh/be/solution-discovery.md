# SA — Solution — phan-anh (Phản ánh hiện trường)

| Field | Value |
|-------|-------|
| feature | `phan-anh` |
| title | [Mobile] [Incident] -> Phản ánh hiện trường |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_5906bba9`) |
| changeScope | `new_page` |
| packKind | **`sheet`** · `DES-MOB-FIELD-REFLECT` `#FR-REFLECT` / `FR-00` · BY-URL `/phan-anh` · **cấm** bottom-sheet hub · **cấm** overwrite `field-reflect` / `van-de-moi` |
| stack | `native_dual` |
| Feature Kind | **sheet** · entry Field hub → `/phan-anh` · pick → form → Create |
| thisAction | **Phản ánh hiện trường** only · PhotoRow → peer `anh-vi-tri` · **cấm** gộp chup-hien-truong / camera-tuan / feedback / invent `api/v1/phan-anh*` |
| domain | **Incident** · **Patrol** · **Integration** · **Gis** · **File** (capture peer) · **cấm** invent `PhanAnhController` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_4b620702` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_9933d542` |
| prior · data_analy | **confirmed** · `_data-analy/phan-anh-*.md` · contentHash `sha256:phan-anh-control-hint-20261120` · bffContentHash `sha256:phan-anh-bff-20261120` |
| peer | `field-reflect` keep · `anh-vi-tri` = shared_action PhotoRow · web FieldReflect+IncidentCreate — **không** overwrite |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role SA |
| versionGate | `first-write` |
| taskId | `task_5906bba9` |
| confirmedBy | agent autoApprove · `task_5906bba9` |
| updatedAt | `2026-11-20T06:25:00.000Z` |

**Cấm:** invent `api/v1/phan-anh*` · invent path ngoài BFF table · clone domain controller trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · system `UIAlert` / `AlertDialog` · fake GPS / itemsOrDemo · Write MFE/native ở role SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite field-reflect / van-de-moi.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` |
| Domain | Incident (checklist · create · image-marks) · Patrol sessions · Integration asset-types · Gis streets · File/AiVision via peer anh-vi-tri |
| API downstream | existing controllers — **không** dedicated PhanAnh* |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · File NuGet cho capture peer |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · **cấm** raw URLSession/OkHttp trong View |
| Sheet | `#FR-REFLECT` · pick (known/unknown) → form → Primary Create |
| GPS | Device CL / Fused · GpsBar stamp · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera / media | PhotoRow max10 · open peer `anh-vi-tri` · bind `MediaIds` + object sidecar · **GAP-MOB-PA-MEDIA-01 CLOSED** |
| Offline | Queue `POST incident/incidents` (+ optional image-marks) · toast sync · **cấm** fake 200 |
| Persist BE mới | **không** — reuse CreateIncidentRequest live · Step 4b **N/A** |
| Sibling | field-reflect keep · anh-vi-tri shared_action · van-de / van-de-moi **không** overwrite |
| Out of pack | invent phan-anh API · checklist admin CRUD · export · mfeStdUrl · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `phan-anh` → **sheet** · owner `DES-MOB-FIELD-REFLECT` · web `/phan-anh` |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `GET patrol/sessions` · `GET gis/streets/search` · `POST incident/incidents` · optional `POST incident/image-marks` |
| Capture peer | `files/*` · optional `ai-vision/*` via `anh-vi-tri` — **không** gộp VIS vào slug |
| Step 4b | **N/A** — không endpoint/migration mới · gaps = client wire + empty/fail contract |
| Rationale | BFF table + real-data khớp live Incident/Patrol/Integration/Gis · PhotoRow peer đã SA-confirmed |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` | **cấm** `PhanAnhController` local |
| BE HTTP | Incidents · Checklist · PatrolSessions · AssetTypes · Gis · File | **cấm** invent phan-anh path |
| Create body | `CreateIncidentRequest` live | Title · Route* · Kind · HasGps · Lat/Lng · Severity · Description · MediaIds · Checks · Status · Assignee* · Km* · ResolvedOnSite |
| Checklist | GET only by `assetTypeCode` | **GAP-MOB-PA-CHK-01 CLOSED** · admin CRUD = OUT (`van-de-checklist`) |
| Sessions | GET live-only «Đang tuần» | **GAP-MOB-PA-SESS-01 CLOSED** · empty/fail toast · **cấm** itemsOrDemo |
| GIS | `gis/streets/search` near GPS | **GAP-MOB-PA-GIS-01 CLOSED** · stamp Route/chainage |
| Media | peer anh-vi-tri | **GAP-MOB-PA-MEDIA-01 CLOSED** · MediaIds ≤10 · **cấm** invent upload trên slug |
| HTTP app | UseCases + ApiClient | **cấm** raw HTTP trong View |
| Location | `GetCurrentLocationUseCase` | allow / deny / GpsBar |
| Offline queue | `OfflineQueueStore` · Create (+ marks) | sync sibling offline pattern |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Kit | SheetTitle · Radio · AssetTypeGrid · PillSelect · TunnelCheck · PhotoRow · RouteChainage · ListRow · GpsBar · Select · Textarea · Checkbox · Primary · GPS deny · leaveConfirm | kit_missing Design **approve** |
| Modals | `DES-MOB-GPS-DENY` · leaveConfirm | **cấm** system alert |
| Surfaces | Full screen sheet · **cấm** bottom-sheet packKind |
| Tabs | Shell Tab giữ | **cấm** invent (`GAP-TAB-01`) |
| Dual | iOS + Android same zones | **GAP-MOB-PA-DUAL-01** Design **closed** |
| Peer pack | field-reflect · anh-vi-tri | **keep** · **không** overwrite |

---

## BFF / API contract (from analy BFF table)

| Action / zone | Method | App path | BFF | Downstream | Gap |
|---------------|--------|----------|-----|------------|-----|
| Catalog loại TS | GET | `integration/asset-types` | proxy | AssetTypes | **CLOSED** |
| Checklist by asset | GET | `incident/checklist?assetTypeCode=` | proxy | checklist | **GAP-MOB-PA-CHK-01 CLOSED** (GET only) |
| Prefill ca Đang tuần | GET | `patrol/sessions` | proxy | PatrolSessions | **GAP-MOB-PA-SESS-01 CLOSED** (live-only) |
| Street near GPS | GET | `gis/streets/search` | proxy | Gis | **GAP-MOB-PA-GIS-01 CLOSED** |
| Tạo vấn đề | POST | `incident/incidents` | proxy | Incidents.Create | **CLOSED** |
| Pin marks | POST | `incident/image-marks` | proxy | image marks | optional after create |
| Capture upload | POST/PUT | `files/*` · `ai-vision/*` | File/proxy | File / AiVision | peer anh-vi-tri · **MEDIA-01 CLOSED** |
| GPS / camera / kind / draft | — | — | — | Device / local | **không** API |

### Sessions query (P1)

`search` · `status` · `route` · `page=1` · `pageSize=50` · filter client **active «Đang tuần»** · **live-only**.

| Outcome | UI |
|---------|-----|
| GET OK + active | bind sessionStamp Route·Km·PatrolType · assignee RO |
| GET OK + empty / no active | empty · toast «Không có ca đang tuần» |
| GET fail | empty · toast «Không tải được ca tuần» · **cấm** itemsOrDemo |

### Create body (P1 · web bind)

| Field | P1 |
|-------|-----|
| `Title` | `{assetName} · {kindLabel}` |
| `RouteName` / `RouteCode` | chainage + street/GPS route |
| `IncidentType` / `Kind` | pill value |
| `HasGps` | `true` khi có fix |
| `Lat` / `Lng` | object pin ưu tiên · else photographer GPS |
| `Severity` | select |
| `Description` | tunnel lines + mô tả |
| `MediaIds` | photo mediaId[] ≤10 |
| `Pins` | objectLat/Lng + tapNx/Ny sidecar |
| `Checks` | `{ kind: Damage, label }` |
| `Status` | `new` · `completed` nếu resolvedOnSite |
| `AssigneeCode` / `AssigneeName` | actor |
| `AssetLabel` | asset name |
| `KmStart` / `KmEnd` | chainage |
| `RequestedAt` | ISO UTC |
| `ResolvedOnSite` / `OnSiteResult` | optional |

### Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/phan-anh*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| * | checklist tabs/lines CRUD | OUT slug · admin `van-de-checklist` |

---

## Device / offline / GPS (HARD)

| Concern | Decision |
|---------|----------|
| GPS | GpsBar chốt · deny modal `DES-MOB-GPS-DENY` · Create vẫn cho phép nếu policy PO = HasGps false + banner · **cấm** fake coords |
| Camera | max 10 · PhotoRow → anh-vi-tri · MediaIds bind |
| Offline | Queue Create (+ image-marks) khi mất mạng · retry sync · toast · **cấm** fake success |
| Sessions | live-only · **cấm** cache demo |
| JWT | BFF Bearer · company headers |
| Dual | same API + zones iOS/Android |
| Store privacy | GPS + Camera + Photos · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`) |

---

## GAP register (SA)

| GAP | Resolution | Owner next |
|-----|------------|------------|
| GAP-MOB-PA-SESS-01 | Client live-only + empty/fail toast contract · reuse GET sessions | Dev dual |
| GAP-MOB-PA-CHK-01 | GET checklist by assetTypeCode only · **cấm** invent CRUD | Dev dual |
| GAP-MOB-PA-GIS-01 | GET gis/streets/search stamp route · fail → manual RouteChainage | Dev dual |
| GAP-MOB-PA-MEDIA-01 | PhotoRow → anh-vi-tri · MediaIds on Create · **cấm** invent upload slug | Dev dual · peer keep |
| GAP-MOB-PA-DUAL-01 | Design closed · SA: same contract dual | Dev dual |
| Step 4b | **N/A** — no new BE/migration | — |

---

## Tasks hint (TL next)

| Id hint | Scope |
|---------|-------|
| T-PA-IOS-01 | Sheet FR-REFLECT pick+form wire |
| T-PA-IOS-02 | UseCases asset-types · checklist · sessions · gis · create · offline queue |
| T-PA-IOS-03 | PhotoRow → anh-vi-tri · MediaIds · GPS deny |
| T-PA-AND-01..03 | Mirror Android |
| T-PA-QA-01 | Maestro dual · e2e-qa-mobile |
| T-BE | **n/a** Step 4b |

---

## solution_confirm

| Field | Value |
|-------|-------|
| decision | **approve** |
| autoApprove | ON |
| rationale | Design confirmed · BFF table CLOSED/wire · gaps = client contract · no invent API · Step 4b N/A · peer anh-vi-tri SA-confirmed |
| next | **team-lead** · `/agent-team-lead-mobile` |
| e2e | queued `/agent-qa*` only |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:25:00.000Z |
| versionGate | first-write |
| contentHash | sha256:phan-anh-sa-sol-20261120 |
| bffContentHash | sha256:phan-anh-bff-20261120 |
| priorDesignHash | sha256:phan-anh-control-hint-20261120 |
| ctxHash | sha256:phan-anh-ctx-20261120 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
