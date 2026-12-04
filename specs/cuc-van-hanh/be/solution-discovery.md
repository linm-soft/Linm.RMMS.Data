# SA — Solution discovery — cuc-van-hanh

| | |
|--|--|
| Feature | `cuc-van-hanh` |
| Title | [Mobile] Hub vận hành theo khu |
| packKind | `hub` |
| lane | `mobile` |
| Role | `sa` · `/agent-sa-mobile` |
| Status | **confirmed** (autoApprove=ON) |
| changeScope | `new_page` (native) · web CucOpsPage live |
| taskId | `task_cae36b90` |
| writtenAt | `2026-11-19T09:30:00.000Z` |
| skillId | `agent-sa-mobile` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| contentHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| prior | data_analy · po · design = **confirmed** · UNCLEAR=none |

## 1. Quyết định chốt

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | **Reuse** BFF catch-all + BE `GET cuc/zones/{code}/dashboard?from&to` | Endpoint live · URL-MAP · web `loadCucDashboard` — **cấm** invent path/DTO |
| D2 | Native **new_page** hub KPI + date filter · no submit | packKind=hub · formPattern=N/A · cấm typed CRUD · toolbar/export none |
| D3 | App gọi **chỉ** `{BffBase}/mobile-bff/api/v1/...` | MobileApiProxy 1:1 → `api/v1/cuc/...` · cấm gọi `:5101` / ERP.* |
| D4 | 7 counts bind DTO · card tap = **local nav** sibling | patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec (+ status qs) · **cấm** auto start sibling |
| D5 | Filter sheet local `from`/`to` · default `ictToday()` ICT · Apply = re-GET | BE `CucDashboardRules.TryParseRange` · 400 range · 404 zone |
| D6 | Offline = soft last-success cache (optional) · GPS = **N/A** | Hub RO read · không submit · không map |
| D7 | Step 4b / migration = **N/A** | Endpoint + CucBoardService.GetDashboardAsync đã có |
| D8 | solution_confirm = **approve** | autoApprove=ON · GAP none |

## 2. Architecture (same BFF + offline/GPS)

```
[cuc-khu OpsCriterion / onOpenOps]
        │ nav cucPaths.ops(zone)
        ▼
[iOS / Android · #sc-cuc-van-hanh · data-testid=cuc-ops]
  ApiClient.base = {BffBase}/mobile-bff/api/v1
        │ GET cuc/zones/{code}/dashboard?from&to
        ▼
[Linm.RMMS.Mobile.Bff · MobileApiProxyController {**path}]
        │ forward 1:1
        ▼
[Linm.RMMS.WebService · CucBoardController]
  GetDashboard · CucBoardService.GetDashboardAsync
        │
        ▼
  DTO CucZoneDashboardDto: name · groupKey · from/to · 7 counts
```

| Layer | Repo | Ownership |
|-------|------|-----------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | Hub + filter sheet + 7 HubTiles + empty/error/retry |
| BFF | `Linm.RMMS.Mobile.Bff` | Proxy only — **không** dedicated Cuc controller · **không** DbContext |
| BE | `Linm.RMMS.WebService` · `CucBoardController` | Same API as web · **cấm ERP.*** |
| Peer web | `/cuc/:khuKey/van-hanh` | RO parity reference — **cấm** mfeStdUrl |

## 3. API contract (bind — không invent)

| Action | Method | App path (`{BffPrefix}`) | Downstream | Notes |
|--------|--------|--------------------------|------------|-------|
| Dashboard load | GET | `cuc/zones/{code}/dashboard` | `CucBoardController.GetDashboard` | qs `from` `to` required · ISO `YYYY-MM-DD` ICT |
| Retry / Apply filter | GET | same | same | re-GET · giữ `code` + range mới |
| Nav back | — | — | local | pop → `cuc-khu` |
| Card nav | — | — | local | `cucDashboardLinks(groupKey, from, to)` · sibling owner |
| Auth miss | — | — | UI empty | no token → **không** GET · parity web |

### Params

| Param | Source | Rule |
|-------|--------|------|
| `code` | route `:khuKey` | URL-decode · vd `REG-I` / `REG-II` |
| `from` | filter state | ISO date · default `ictToday()` Asia/Ho_Chi_Minh |
| `to` | filter state | ISO date · default = `from` (Today) |

### Response bind (UI)

| Field | UI zone | Rule |
|-------|---------|------|
| `name` | NavTitle | blank → LOOKUP `infra.ops` = Vận hành |
| `groupKey` | card href qs | `group` / `zone` cho sibling |
| `from` / `to` | FilterRow meta | echo + link qs |
| `patrolCount` | cardPatrol | → giam-sat |
| `inspectCount` | cardInspect | → cuc-phien |
| `incidentCount` | cardIncident | → van-de |
| `workNewCount` | cardWorkNew | → cong-viec `status=new` |
| `workInProgressCount` | cardWorkProg | → cong-viec `status=in_progress` |
| `workDoneCount` | cardWorkDone | → cong-viec `status=done` |
| `workOverdueCount` | cardWorkOver | → cong-viec `overdue=1` |
| throw / network | errLoad + btnRetry | catch + re-GET |
| all counts 0 (HTTP 200) | cards show 0 | **không** fake · empty visual OK |

### Cấm API

- Invent `api/v1/cuc-van-hanh` / mobile-only DTO
- POST/PUT/DELETE dashboard
- ERP.* · Domains/Master
- App → service URL trực tiếp (`:5101`)
- Gộp sibling list bodies (`patrol/*` · `incident/*` · `maintenance/*`) vào owner
- Bind board/infra overview APIs trên hub này (owner `cuc-khu` / `cuc-ha-tang`)

## 4. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Online | Primary: GET on appear + Apply filter + Retry |
| Offline | Optional soft cache last **HTTP 200** body keyed `code|from|to` · stale OK show + banner nhẹ nếu kit có · **không** queue write |
| GPS | **N/A** — hub không map / không capture vị trí |
| Auth | Bearer qua BFF · miss → empty chrome (parity web) · **không** silent invent |
| Sync | N/A — no local mutation |

## 5. Native module map (handoff Dev)

| Zone id | Control | iOS | Android | Notes |
|---------|---------|-----|---------|-------|
| title | NavTitle | LinmTopBar | TopAppBar | GET `name` |
| filterBtn | FilterRow | filter chip | filter row | meta `from – to` · mở sheet |
| filterSheet | BottomSheet | sheet | sheet | from/to · Today · Apply |
| cardPatrol / Inspect / Incident | HubTile | DashCard | HubTile | count + nav |
| secWork | SectionLabel | section | section | LOOKUP `dash.work` |
| cardWorkNew/Prog/Done/Over | HubTile | DashCard | HubTile | status qs |
| errLoad / btnRetry | Text+Button | retry CTA | retry CTA | re-GET |
| navBack | BackButton | pop | popBackStack | → cuc-khu |
| skel | Skeleton | loading | loading | 4 cards khi chưa data |

Screen: `#sc-cuc-van-hanh` · `data-testid=cuc-ops`  
Zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · tabs: none  
States: default · loading · empty · error · filter sheet  
Entry: cuc-khu OpsCriterion → `cucPaths.ops(zone)`

## 6. Risks & non-goals

| Risk / OUT | Mitigation |
|------------|------------|
| Sibling giam-sat / cuc-phien / van-de / cong-viec pending | **cấm** auto start · chỉ nav + query |
| Ship hardcode counts khi BFF OK | Bind DTO only · 0 = thật |
| Step 4b temptation | N/A · endpoint exists |
| mfeStdUrl / web MAIN3 | **cấm** · native only |
| MapLibre / GPS / CRUD / export | OUT · không thuộc hub này |

## 7. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| next role | `team_lead` · `/agent-team-lead-mobile` |
| OUT for Dev | invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts |

## 8. Artifact / handoff

| Artifact | Path |
|----------|------|
| full | `specs/cuc-van-hanh/be/solution-discovery.md` |
| compact | `specs/cuc-van-hanh/handoff/sa-compact.md` |
| prior design | `handoff/design-compact.md` |
| BFF map | `specs/_data-analy/cuc-van-hanh-bff-endpoints.md` |
| CTX | `docs/context/features/cuc-van-hanh.md` |
| STATUS | `specs/cuc-van-hanh/STATUS.md` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
