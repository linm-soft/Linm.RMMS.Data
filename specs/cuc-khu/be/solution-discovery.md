# SA — Solution discovery — cuc-khu

| | |
|--|--|
| Feature | `cuc-khu` |
| Title | [Mobile] Hub một khu quản lý (Cục) |
| packKind | `hub` |
| lane | `mobile` |
| Role | `sa` · `/agent-sa-mobile` |
| Status | **confirmed** (autoApprove=ON) |
| changeScope | `new_page` (native) · web CucKhuPage live RO hub |
| formPattern | **N/A** (hub 2-face · no submit · toolbar/export none) |
| stack | `native_dual` |
| taskId | `task_b3879d07` |
| writtenAt | `2026-11-19T18:45:00.000Z` |
| skillId | `agent-sa-mobile` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| contentHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| analyHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| bffHash | `sha256:00075a99e2120ca99395565b282951b396f3e58ae9a5ecc10ce3aca8f35f7c66` |
| prior | data_analy · po · design = **confirmed** · UNCLEAR=none |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| autoApprove | **ON** |
| e2eQa | ON (queued → `/agent-qa*` only) · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| solution_confirm | **approve** |
| confirmedBy | agent autoApprove · `task_b3879d07` |

**Cấm:** invent `api/v1/cuc-khu` / mobile-only DTO · typed CRUD · POST/PUT/DELETE · ERP.* · Domains/Master · app `:5101` · bind `GET .../dashboard` / `.../infrastructure/{topic}` / `GET /cuc/board` trên owner · GIS · toolbar/export · `mfeStdUrl` · re-scan demo · Write MFE/native · Step 4b / migration · auto-start sibling packs.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub RO = **no write queue**).

---

## 1. Quyết định chốt

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | **Reuse** BFF catch-all + BE `GET cuc/zones/{code}` + `GET cuc/zones/{code}/infrastructure` | Endpoint live · URL-MAP `/cuc/:khuKey` · web `loadCucZone` / `loadCucInfra` — **cấm** invent |
| D2 | Native **new_page** hub RO · 2 face (work / area) | packKind=hub · formPattern=N/A · segment local qs `mat` · **không** API face-switch |
| D3 | App gọi **chỉ** `{BffBase}/mobile-bff/api/v1/...` | `MobileApiProxyController` 1:1 → `api/v1/cuc/...` · **cấm** gọi service URL |
| D4 | Face work = InfraDashboard KPI/ops · face area = `routes[]` | Cite design + real-data · LOOKUP `tab.*` + web fallback |
| D5 | Sibling CTA only · **không** bind detail/dashboard trên owner | `cuc-ha-tang` · `cuc-van-hanh` = pending_confirm · **cấm** auto start |
| D6 | Offline = soft last-200 cache (optional) · GPS = **N/A** | Hub RO · no submit · no map |
| D7 | Step 4b / migration = **N/A** | Endpoint + `CucBoardController` / `CucInfraRules` đã có |
| D8 | Gates TZ/XCO/SHARE = **tz_na** / **xco_na** / **share_na** | No DATE filter · no invent View/{id} · no new table |
| D9 | solution_confirm = **approve** | autoApprove=ON · GAP none |
| D10 | Parent board `loadCucBoard` slug | Owner parent `cuc` / `cuc-dbvn` · entry = `cucPaths.khu` · **không** bind board GET trên owner |

---

## 2. Architecture (same BFF + offline/GPS)

```
[deep-link / board card → cucPaths.khu(code)]
        │
        ▼
[iOS / Android · #sc-cuc-khu · data-testid=cuc-khu]
  ApiClient.base = {BffBase}/mobile-bff/api/v1
        │ GET cuc/zones/{code}
        │ GET cuc/zones/{code}/infrastructure
        ▼
[Linm.RMMS.Mobile.Bff · MobileApiProxyController {**path}]
        │ forward 1:1
        ▼
[Linm.RMMS.WebService · CucBoardController]
  GetZone · GetInfrastructure · CucInfraRules.Overview
        │
        ▼
  Zone: name · ops counts · routes[]
  Infra: KPI / charts / office / summary (available false → — / empty)
```

| Layer | Repo | Ownership |
|-------|------|-----------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | Hub 2-face · segment · KPI/ops/routes · empty/error/retry |
| BFF | `Linm.RMMS.Mobile.Bff` | Proxy only — **không** dedicated Cuc controller · **không** DbContext |
| BE | `Linm.RMMS.WebService` · `CucBoardController` | Same API as web · **cấm ERP.*** |
| Peer web | `/cuc/:khuKey` · `?mat=khu` | RO parity reference — **cấm** mfeStdUrl |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-khu` → **hub** · `#sc-cuc-khu` · DES-MOB-CUC-KHU · zones NAV·SEG·WORK·AREA·EMPTY·ERROR·LOADING |
| App prefix | `mobile-bff/api/v1` |
| App paths | `GET cuc/zones/{code}` · `GET cuc/zones/{code}/infrastructure` |
| Face qs | `mat=khu` = area · omit = work · **UI only** · **không** gửi BE |
| Step 4b | **N/A** — endpoint đã có · **cấm** invent / migration |

---

## 3. API contract (bind — không invent)

| Action / zone | Method | App path (`{BffPrefix}`) | Downstream | Notes |
|---------------|--------|--------------------------|------------|-------|
| Zone load | GET | `cuc/zones/{code}` | `CucBoardController.GetZone` | `code`=`:khuKey` URL-decode · name + ops + routes |
| Infra overview | GET | `cuc/zones/{code}/infrastructure` | `GetInfrastructure` · `CucInfraRules.Overview` | KPI/charts/office/summary |
| Retry | GET | same ×2 | same | empty/error UI · **cấm** fake success |
| Face switch | — | — | local qs `mat` | segment · **không** API |
| Nav sibling infra | — | — | local nav | `cucPaths.infra` · **không** GET detail trên owner |
| Nav sibling ops | — | — | local nav | `cucPaths.ops` · **không** GET dashboard trên owner |
| Auth miss | — | — | empty chrome | no token → skip GET (web parity) |

### Params

| Param | Source | Rule |
|-------|--------|------|
| `code` | route `:khuKey` | URL-decode · vd `REG-II` |
| `mat` | query UI only | `khu` = face area · omit = work · **không** gửi BE |

### Response bind (UI)

| Source | UI zone | Rule |
|--------|---------|------|
| `CucZoneDetailDto.name` (+ carriedName / code) | NavTitle | `displayZoneName` |
| zone `patrolCount` `peopleCount` `incidentCount` `workCount` | opsTile + 4 metric | → sibling `cuc-van-hanh` |
| zone `routes[]` | area face route* | routeName · km stamps · empty → routeEmpty |
| `CucInfraOverviewDto` | kpi* / donut / office / summary | `available` false → `—` / emptyInfra |
| throw / network | errLoad + btnRetry | catch + re-GET both |
| no token / null | empty chrome | **không** invent |

### Có trên domain — **không** thuộc owner P1

| Method | Path | Owner |
|--------|------|-------|
| GET | `cuc/zones/{code}/dashboard` | `cuc-van-hanh` |
| GET | `cuc/zones/{code}/infrastructure/{topic}` | `cuc-ha-tang` |
| GET | `cuc/board` | parent board · **không** bind trên khu |
| POST/PUT/DELETE | — | **không tồn tại** · **cấm** invent |

### Cấm API

- Invent `api/v1/cuc-khu` / mobile-only DTO / fork response
- App → `:5101` / ERP.* / Domains/Master
- Gộp dashboard / infra detail / GIS vào BFF table owner
- Ship hardcode KPI khi BFF OK

---

## 4. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Online | Primary: parallel GET zone + infra on appear (+ pull-retry) |
| Offline | Optional soft cache last **HTTP 200** keyed `code` (zone + infra) · stale OK + banner nhẹ nếu kit có · **không** write queue · **cấm** fake success |
| GPS | **N/A** — hub không map / không capture vị trí (Donut = chart) |
| Auth | Bearer qua BFF · miss → empty chrome · **không** silent invent |
| Sync | N/A — no local mutation |
| Camera / Push | **N/A** |

---

## 5. Implement gates (confirm)

| Gate | Decision | Note |
|------|----------|------|
| TZ | **tz_na** | không DATE filter / timezone field trên hub |
| XCO | **xco_na** | không invent GET/{id} View cross-company trên slug |
| SHARE | **share_na** | không bảng mới · no-parent-json-field |
| Offline | **no write queue** | soft RO cache optional |
| GPS | **n/a** | — |
| Store | **N/A** signup | **cấm** `localhost` / LAN · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T18:45:00.000Z`.

---

## 6. Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | existing DTOs · **cấm** fork |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** · Step 4b **N/A** |

---

## 7. Native module map (handoff Dev)

| Zone id | Control | iOS | Android | Notes |
|---------|---------|-----|---------|-------|
| title | NavTitle | LinmTopBar | TopAppBar | GET zone name |
| segWork / segArea | SegmentTab | LinmSegment | LinmSegment | qs `mat` local |
| kpi* / donut / office / summary | HubTile / Chart / Summary | kit dual | kit dual | GET infra → ha-tang |
| opsTile + 4 metric | HubTile wide | kit dual | kit dual | GET zone → van-hanh |
| route* | Section / Text | list RO | list RO | area · routes[] |
| emptyInfra / routeEmpty | EmptyChrome | empty | empty | no fake success |
| err / retry | ErrorBand + Button | retry | retry | re-GET ×2 |
| navBack | BackButton | pop | popBackStack | → parent board / cuc-dbvn |
| busy | Progress | skeleton | skeleton | loading |

Screen: `#sc-cuc-khu` · `data-testid=cuc-khu`  
States: work · area · loading · empty · emptyInfra · error  
Entry: deep-link `/cuc/:khuKey` · board → `cucPaths.khu`  
AC: CKH-AC-01…10  
devSlash: `/agent-dev-ios` + `/agent-dev-android`

---

## 8. Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP GET zone + infra | web CucKhuPage | **Giữ** · reuse BFF proxy |
| Mobile.Bff dedicated cuc-khu | **không** | **Cấm** tạo · catch-all only |
| Native hub 2-face | **DELTA UI** iOS + Android | wire DES-MOB-CUC-KHU · dual parity |
| Sibling packs | pending_confirm | CTA nav stub · **cấm** auto start |
| Parent board wire | parent feature | entry only · **không** board GET trên owner |

---

## 9. Risks & non-goals

| Risk / OUT | Mitigation |
|------------|------------|
| Invent path / DTO | Cite bff-endpoints · URL-MAP only |
| Detail/dashboard leak | Owner sibling · không bind trên hub |
| Fake KPI offline | empty/error · soft cache only last-200 |
| Step 4b temptation | N/A · endpoint exists |
| mfeStdUrl / web MAIN3 | **cấm** · native only |
| Sibling auto start | pending_confirm · GAP-MOB-ACT-06 |

---

## 10. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| next role | `team_lead` · `/agent-team-lead-mobile` |
| OUT for Dev | invent API · CRUD · ERP · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl · Step 4b |

---

## 11. Artifact / handoff

| Artifact | Path |
|----------|------|
| full | `specs/cuc-khu/be/solution-discovery.md` |
| compact | `specs/cuc-khu/handoff/sa-compact.md` |
| prior design | `specs/cuc-khu/handoff/design-compact.md` |
| bff | `specs/_data-analy/cuc-khu-bff-endpoints.md` |
| STATUS | `specs/cuc-khu/STATUS.md` |
