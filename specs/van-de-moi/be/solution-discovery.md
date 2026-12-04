# SA — Solution — van-de-moi (Ghi sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| title | [Mobile] [Incident] -> Ghi sự cố |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_df33c368`) |
| changeScope | `new_page` |
| packKind | **`sheet`** · `#INC-N` / `DES-MOB-INC-FORM` · BY-URL `/van-de/moi` · **cấm** bottom-sheet hub · **cấm** overwrite `incident-create` / `phan-anh` |
| stack | `native_dual` |
| Feature Kind | **sheet** · entry van-de FAB/banner · trang-chu quick · pick → form → INC-CAP → Create |
| thisAction | **Ghi sự cố** only · PhotoRow → peer `anh-vi-tri` · **cấm** gộp list/detail/checklist CRUD / chup-hien-truong / invent `api/v1/van-de*` |
| domain | **Incident** · **Patrol** · **Integration** · **Gis** · **File** (capture peer) · **cấm** invent `VanDeMoiController` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_4eee0edd` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_4d4039b5` |
| prior · data_analy | **confirmed** · `_data-analy/van-de-moi-*.md` · contentHash `sha256:van-de-moi-control-hint-20261120` · bffContentHash `sha256:van-de-moi-bff-20261120` |
| peer | `incident-create` / `phan-anh` keep · `anh-vi-tri` = shared_action PhotoRow · web IncidentCreatePage — **không** overwrite |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role SA |
| versionGate | `first-write` |
| taskId | `task_df33c368` |
| confirmedBy | agent autoApprove · `task_df33c368` |
| updatedAt | `2026-11-20T08:05:00.000Z` |

**Cấm:** invent `api/v1/van-de*` · invent path ngoài BFF table · clone domain controller trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · system `UIAlert` / `AlertDialog` · fake GPS / itemsOrDemo · Write MFE/native ở role SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite incident-create / phan-anh.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` |
| Domain | Incident (checklist · init-data · create · image-marks) · Patrol sessions · Integration asset-types · Gis streets · File/AiVision via peer anh-vi-tri |
| API downstream | existing controllers — **không** dedicated VanDeMoi* |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · File NuGet cho capture peer |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · **cấm** raw URLSession/OkHttp trong View |
| Sheet | `#INC-N` · pick (known/unknown) → form → Primary Create · owns chrome «Ghi sự cố» |
| GPS | Device CL / Fused · GpsBar stamp · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera / media | PhotoRow max10 · open peer `anh-vi-tri` · bind `MediaIds` + object sidecar · **GAP-MOB-VDM-CAP-01 CLOSED** |
| Offline | Queue `POST incident/incidents` (+ optional image-marks) · toast sync · **cấm** fake 200 · **GAP-MOB-VDM-CREATE-01 CLOSED** (client wire) |
| Persist BE mới | **không** — reuse CreateIncidentRequest live · Step 4b **N/A** |
| Sibling | van-de (list) · van-de-detail / checklist / trao-doi nav only · incident-create / phan-anh **keep** · anh-vi-tri shared_action |
| Out of pack | invent van-de API · checklist admin CRUD · export · mfeStdUrl · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `van-de-moi` → **sheet** · owner `#INC-N` / `DES-MOB-INC-FORM` · web `/van-de/moi` · IncidentCreatePage |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `GET incident/incidents/init-data` · `GET patrol/sessions` · `GET gis/streets/search` · `POST incident/incidents` · optional `POST incident/image-marks` |
| Capture peer | `files/*` · optional `ai-vision/*` via `anh-vi-tri` — **không** gộp VIS vào slug |
| Step 4b | **N/A** — không endpoint/migration mới · gaps = client wire + empty/fail contract |
| Rationale | BFF table + real-data khớp live Incident/Patrol/Integration/Gis · PhotoRow peer đã SA-confirmed · peer phan-anh cùng Create contract |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` | **cấm** `VanDeMoiController` local |
| BE HTTP | Incidents · Checklist · PatrolSessions · AssetTypes · Gis · File | **cấm** invent van-de path |
| Create body | `CreateIncidentRequest` live | Title · Route* · Kind · HasGps · Lat/Lng · Severity · Description · MediaIds · Checks · Status · Assignee* · Km* · ResolvedOnSite |
| Checklist | GET only by `assetTypeCode` | **GAP-MOB-VDM-CHK-01 CLOSED** · admin CRUD = OUT (`van-de-checklist`) |
| Sessions | GET live-only «Đang tuần» | **GAP-MOB-VDM-SESS-01 CLOSED** · empty/fail toast · **cấm** itemsOrDemo |
| GIS | `gis/streets/search` near GPS | **GAP-MOB-VDM-GIS-01 CLOSED** · stamp Route/chainage · fail → manual |
| Media | peer anh-vi-tri | **GAP-MOB-VDM-CAP-01 CLOSED** · MediaIds ≤10 · **cấm** invent upload trên slug |
| Create | POST incidents + offline queue | **GAP-MOB-VDM-CREATE-01 CLOSED** · wire CreateIncidentRequest · **cấm** invent body |
| HTTP app | UseCases + ApiClient | **cấm** raw HTTP trong View |
| Location | `GetCurrentLocationUseCase` | allow / deny / GpsBar |
| Offline queue | `OfflineQueueStore` · Create (+ marks) | sync sibling offline pattern (phan-anh / incident-create) |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Kit | SheetTitle · LargeTitle · Radio · AssetTypeGrid · PillSelect · TunnelCheck · PhotoRow · RouteChainage · ListRow · GpsBar · Select · Textarea · Checkbox · Primary · GPS deny · leaveConfirm | kit_missing Design **approve** |
| Modals | `DES-MOB-GPS-DENY` · leaveConfirm | **cấm** system alert |
| Surfaces | Full screen sheet · **cấm** bottom-sheet packKind |
| Tabs | Shell Tab incident active | **cấm** invent (`GAP-TAB-01`) |
| Dual | iOS + Android same zones | **GAP-MOB-VDM-DUAL-01** Design **closed** |
| Peer pack | incident-create · phan-anh · anh-vi-tri · van-de | **keep** · **không** overwrite |

---

## BFF / API contract (from analy BFF table)

| Action / zone | Method | App path | BFF | Downstream | Gap |
|---------------|--------|----------|-----|------------|-----|
| Catalog loại TS | GET | `integration/asset-types` | proxy | AssetTypes | **CLOSED** |
| Checklist by asset | GET | `incident/checklist?assetTypeCode=` | proxy | checklist | **GAP-MOB-VDM-CHK-01 CLOSED** (GET only) |
| Init catalogs | GET | `incident/incidents/init-data` | proxy | Incidents init | **CLOSED** (severity/types optional) |
| Prefill ca Đang tuần | GET | `patrol/sessions` | proxy | PatrolSessions | **GAP-MOB-VDM-SESS-01 CLOSED** (live-only) |
| Street near GPS | GET | `gis/streets/search` | proxy | Gis | **GAP-MOB-VDM-GIS-01 CLOSED** |
| Tạo vấn đề | POST | `incident/incidents` | proxy | Incidents.Create | **GAP-MOB-VDM-CREATE-01 CLOSED** |
| Pin marks | POST | `incident/image-marks` | proxy | image marks | optional after create |
| Capture upload | POST/PUT | `files/*` · `ai-vision/*` | File/proxy | File / AiVision | peer anh-vi-tri · **CAP-01 CLOSED** |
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
| `Severity` | select · default `medium` |
| `Description` | tunnel lines + mô tả |
| `MediaIds` | photo mediaId[] ≤10 |
| `Pins` | objectLat/Lng + tapNx/Ny sidecar |
| `Checks` | `{ kind, label, typeCode? }` |
| `Status` | `new` · `completed` nếu resolvedOnSite |
| `AssigneeCode` / `AssigneeName` | actor |
| `AssetLabel` | asset name |
| `KmStart` / `KmEnd` | chainage |
| `RequestedAt` | ISO UTC |
| `ResolvedOnSite` / `OnSiteResult` | optional (UI → Status/Description) |

### Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/van-de*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| GET | `incident/incidents` | parent list `van-de` · **OUT** create slug |
| * | checklist tabs/lines CRUD | OUT slug · admin `van-de-checklist` |
| POST | `…/{id}/close` · `…/assign` | detail / cong-viec peers |

---

## Device / offline / GPS (HARD)

| Concern | Decision |
|---------|----------|
| GPS | GpsBar chốt · deny modal `DES-MOB-GPS-DENY` · Create vẫn cho phép nếu policy PO = HasGps false + banner · **cấm** fake coords |
| Camera | max 10 · PhotoRow → anh-vi-tri · MediaIds bind · **GAP-MOB-VDM-CAP-01** |
| Offline | Queue Create (+ image-marks) khi mất mạng · retry sync · toast · **cấm** fake success |
| Sessions | live-only · **cấm** cache demo / itemsOrDemo |
| JWT | BFF Bearer · company headers |
| Dual | same API + zones iOS/Android |
| Store privacy | GPS + Camera + Photos · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`) |

---

## GAP register (SA)

| GAP | Resolution | Owner next |
|-----|------------|------------|
| GAP-MOB-VDM-SESS-01 | Client live-only + empty/fail toast contract · reuse GET sessions | Dev dual |
| GAP-MOB-VDM-CHK-01 | GET checklist by assetTypeCode only · **cấm** invent CRUD | Dev dual |
| GAP-MOB-VDM-GIS-01 | GET gis/streets/search stamp route · fail → manual RouteChainage | Dev dual |
| GAP-MOB-VDM-CAP-01 | PhotoRow → anh-vi-tri · MediaIds on Create · **cấm** invent upload slug | Dev dual · peer keep |
| GAP-MOB-VDM-CREATE-01 | POST CreateIncidentRequest + offline queue · **cấm** invent body/path | Dev dual |
| GAP-MOB-VDM-DUAL-01 | Design closed · SA: same contract dual | Dev dual |
| Step 4b | **N/A** — no new BE/migration | — |

---

## Tasks hint (TL next)

| Id hint | Scope |
|---------|-------|
| T-VDM-IOS-01 | Sheet INC-N pick+form wire · chrome «Ghi sự cố» |
| T-VDM-IOS-02 | UseCases asset-types · checklist · init-data · sessions · gis · create · offline queue |
| T-VDM-IOS-03 | PhotoRow → anh-vi-tri · MediaIds · GPS deny · leaveConfirm |
| T-VDM-AND-01..03 | Mirror Android |
| T-VDM-QA-01 | Maestro dual · e2e-qa-mobile |
| T-BE | **n/a** Step 4b |

---

## solution_confirm

| Field | Value |
|-------|-------|
| decision | **approve** |
| autoApprove | ON |
| rationale | Design confirmed · BFF table CLOSED/wire · gaps = client contract · no invent API · Step 4b N/A · peer anh-vi-tri SA-confirmed · same Create as phan-anh/incident-create |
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
| generatedAt | 2026-11-20T08:05:00.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-moi-sa-sol-20261120 |
| bffContentHash | sha256:van-de-moi-bff-20261120 |
| priorDesignHash | sha256:van-de-moi-control-hint-20261120 |
| taskId | `task_df33c368` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
