# SA — Solution discovery — cuc-ha-tang

| | |
|--|--|
| Feature | `cuc-ha-tang` |
| Title | [Mobile] Chi tiết sổ hạ tầng (sheet RO) |
| packKind | `sheet` |
| lane | `mobile` |
| Role | `sa` · `/agent-sa-mobile` |
| Status | **confirmed** (autoApprove=ON) |
| changeScope | `new_page` (native) · web InfraDetailPage live RO |
| taskId | `task_bca317f5` |
| writtenAt | `2026-11-19T06:45:00.000Z` |
| skillId | `agent-sa-mobile` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| contentHash | `sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d` |
| prior | data_analy · po · design = **confirmed** · UNCLEAR=none |

## 1. Quyết định chốt

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | **Reuse** BFF catch-all + BE `GET cuc/zones/{code}/infrastructure/{topic}` | Endpoint live · URL-MAP · web `loadCucInfraDetail` — **cấm** invent path/DTO |
| D2 | Native **new_page** sheet RO · chart+rows · no submit | packKind=sheet · formPattern=N/A · cấm typed CRUD |
| D3 | Chart dual kit `LinmChartHost` · `chart=donut\|bars` | Design confirmed · field `chart` từ API · cấm type 3 |
| D4 | App gọi **chỉ** `{BffBase}/mobile-bff/api/v1/...` | MobileApiProxy 1:1 → `api/v1/cuc/...` · cấm gọi `:5101` / ERP.* |
| D5 | Overview KPI **không** bind | Owner `cuc-khu` · path `.../infrastructure` (no topic) |
| D6 | Offline = soft last-success cache (optional) · GPS = **N/A** | Sheet RO read · không submit · không map |
| D7 | Step 4b / migration = **N/A** | Endpoint + CucInfraRules đã có |
| D8 | solution_confirm = **approve** | autoApprove=ON · GAP none |

## 2. Architecture (same BFF + offline/GPS)

```
[cuc-khu tile topic(+id)]
        │ nav cucPaths.infra
        ▼
[iOS / Android · #sc-cuc-ha-tang]
  ApiClient.base = {BffBase}/mobile-bff/api/v1
        │ GET cuc/zones/{code}/infrastructure/{topic}?id?
        ▼
[Linm.RMMS.Mobile.Bff · MobileApiProxyController {**path}]
        │ forward 1:1
        ▼
[Linm.RMMS.WebService · CucBoardController]
  GetInfrastructureDetail · CucInfraRules.Detail
        │
        ▼
  DTO: title · chart · series[] · center · rows[]
```

| Layer | Repo | Ownership |
|-------|------|-----------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | Screen + ChartHost + list + empty/error/retry |
| BFF | `Linm.RMMS.Mobile.Bff` | Proxy only — **không** dedicated Cuc controller · **không** DbContext |
| BE | `Linm.RMMS.WebService` · `CucBoardController` | Same API as web · **cấm ERP.*** |
| Peer web | `/cuc/:khuKey/ha-tang/:topic` | RO parity reference — **cấm** mfeStdUrl |

## 3. API contract (bind — không invent)

| Action | Method | App path (`{BffPrefix}`) | Downstream | Notes |
|--------|--------|--------------------------|------------|-------|
| Detail load | GET | `cuc/zones/{code}/infrastructure/{topic}` | `CucBoardController.GetInfrastructureDetail` | `code`=khuKey URL-decode · `topic`∈ INFRA_TOPICS · qs `id?` |
| Retry | GET | same | same | re-GET · giữ params |
| Nav back | — | — | local | pop → cuc-khu |
| Auth miss / 404 / null | — | — | UI empty | copy `Chưa có sổ hạ tầng.` · **không** invent endpoint |

### Params

| Param | Source | Rule |
|-------|--------|------|
| `code` | route `:khuKey` | URL-decode · vd `REG-II` |
| `topic` | route | `tuyen\|van-phong\|cau\|ham\|nut-giao\|tdn\|tmc\|don-vi\|quoc-lo\|cao-toc\|mat-cat` |
| `id` | query optional | slice id · omit = topic aggregate |

### Response bind (UI)

| Field | UI zone | Rule |
|-------|---------|------|
| `title` | NavTitle | blank → `Hạ tầng` |
| `chart` | LinmChartHost | `donut` → Donut + center · `bars` → BarList · else treat empty |
| `series[]` | chart series | từ API · không invent labels |
| `center` / sum km | chartCenter | blank → `—` |
| `rows[]` · title/meta/value | LinmListRow | RO · meta hide nếu empty |
| missing body | EmptyChrome | no token / 404 / null |
| throw / network | errLoad + btnRetry | catch + re-GET |

### Cấm API

- Invent `api/v1/cuc-ha-tang` / mobile-only DTO
- POST/PUT/DELETE infra
- ERP.* · Domains/Master · `/gis/ha-tang`
- Bind overview `GET .../infrastructure` (no topic) trên sheet này
- App → service URL trực tiếp

## 4. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Online | Primary: GET on appear + pull-retry |
| Offline | Optional soft cache last **HTTP 200** body keyed `code|topic|id` · stale OK show + banner nhẹ nếu kit có · **không** queue write |
| GPS | **N/A** — sheet không map / không capture vị trí |
| Auth | Bearer qua BFF · miss → EmptyChrome (parity web) · **không** silent invent |
| Sync | N/A — no local mutation |

## 5. Native module map (handoff Dev)

| Zone id | Control | iOS | Android | Notes |
|---------|---------|-----|---------|-------|
| title | NavTitle | LinmTopBar | TopAppBar | GET title |
| navBack | BackButton | pop | popBackStack | → cuc-khu |
| chartHost | ChartHost | LinmChartHost | LinmChartHost | donut\|bars |
| chartCenter | Text | center label | center label | blank → — |
| row* | Text list | LinmListRow | LinmListRow | RO |
| emptyMiss | EmptyChrome | empty state | empty state | copy cố định |
| errLoad / btnRetry | Text+Button | retry CTA | retry CTA | re-GET |
| busy | Progress | aria-busy | progress | loading |

Screen: `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail`  
States: donut · bars · loading · empty · error  
Entry: cuc-khu InfraDashboard tile → `cucPaths.infra`  
Topics: 11 topic keys (D3 list) · + opt `id`

## 6. Risks & non-goals

| Risk / OUT | Mitigation |
|------------|------------|
| Chart type lạ | Fallback empty · **không** third kit |
| Sibling cuc-khu / cuc-van-hanh pending | **cấm** auto start · chỉ consume entry nav |
| Overview KPI leak | Owner cuc-khu · không bind trên detail |
| Step 4b temptation | N/A · endpoint exists |
| mfeStdUrl / web MAIN3 | **cấm** · native only |

## 7. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| next role | `team_lead` · `/agent-team-lead-mobile` |
| OUT for Dev | invent API · CRUD · ERP · GIS · toolbar/export · overview bind · chart type 3 · mfeStdUrl |

## 8. Artifact / handoff

| Artifact | Path |
|----------|------|
| full | `specs/cuc-ha-tang/be/solution-discovery.md` |
| compact | `specs/cuc-ha-tang/handoff/sa-compact.md` |
| prior design | `handoff/design-compact.md` |
| BFF map | `specs/_data-analy/cuc-ha-tang-bff-endpoints.md` |
| CTX | `docs/context/features/cuc-ha-tang.md` |
| STATUS | `specs/cuc-ha-tang/STATUS.md` |
