# PO — Requirement — cuc-khu

| | |
|--|--|
| feature | `cuc-khu` |
| title | [Mobile] Cục · Khu (hub một khu quản lý) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web `CucKhuPage` live |
| lane | mobile · iOS + Android · **cấm** mfeStdUrl |
| demo | **N/A** · hash skip analy · **cấm** re-scan DemoRoot |
| status | **done** |
| taskId | `task_365f36c8` |
| prior | data_analy `confirmed` · `task_b283a3bb` · contentHash skip |
| autoApprove | ON → Design |
| e2eQa | ON · queued `/agent-qa*` only |
| writtenAt | `2026-11-19T11:20:00.000Z` |

## 1. Goal / DoD

Native hub `#sc-cuc-khu` (`data-testid=cuc-khu`) mở từ deep-link `/cuc/:khuKey` hoặc board zone → `cucPaths.khu(code)`:

1. **2 face** cùng slug: work (InfraDashboard) · area (`?mat=khu` / segment Khu QL).
2. **GET thật** zone + infrastructure overview (BFF proxy → `CucBoardController`) · **cấm** fake KPI khi BFF OK.
3. KPI / legend / office / summary → sibling `cuc-ha-tang` · OpsCriterion → `cuc-van-hanh` (pending_confirm · **cấm** auto start).
4. Dual empty / error / retry · no-token blank · offline = error + Retry (**cấm** fake 200).
5. Dual chrome iOS ↔ Android · **không** typed CRUD · **không** toolbar/export · **không** MapLibre trên slug.

## 2. changeScope HARD

| | |
|--|--|
| IN | new_page native hub · RO GET ×2 · segment 2 face · sibling CTA enqueue stamp |
| OUT | invent `cuc-khu` API · ERP.* · mfeStdUrl · WebView · POST/PUT/DELETE · export · bind `.../dashboard` / infra detail body trên owner · GIS `/gis/ha-tang` |
| notes | `changeScope=new_page` · packKind=hub · formPattern=N/A (no submit) |

## 3. Screens / zones

| Id | Surface | AC |
|----|---------|-----|
| `#sc-cuc-khu` | hub full · dual | entry deep-link / board · auth required |
| `navBack` | BackButton | pop parent board / `cuc-dbvn` |
| `title` | NavTitle | `displayZoneName(name, state, code)` từ GET zone |
| `segWork` / `segArea` | SegmentTab | LOOKUP `tab.work` / `tab.area` · local qs `mat` · **không** đổi feature route |
| work face | InfraDashboard | asOf · emptyInfra · kpi* ×8 · donut+legend · office · summary · opsTile |
| area face | routes | `routeTitle` · `routeName` · `segmentKm` · `routeEmpty` |
| `errLoad` / `btnRetry` | ErrorBand | LOOKUP `loadError` / `retry` · re-GET zone (+ infra) |
| `skel` | Skeleton | loading busy |
| empty / no-token | chrome | blank · **không** GET |

**tabs:** content segment 2 face — shell tabs giữ. Toolbar/export: **none**.

## 4. Action tree (1 action = 1 feature)

```
cuc / cuc-dbvn
└── cuc-khu                         ← owner · this pack
    ├── (seg / KPI / donut / routes / retry)  ← same-slug chrome · cấm enqueue
    ├── cuc-ha-tang                 ← sibling · pending_confirm
    └── cuc-van-hanh                ← sibling · pending_confirm
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-khu` | Open khu hub | hub | **this turn** |
| `cuc-ha-tang` | Open infra topic (+opt id) | sheet | pending_confirm · **cấm** auto start |
| `cuc-van-hanh` | Open ops | hub | pending_confirm · **cấm** auto start |

Cite analy: `specs/_data-analy/cuc-khu-action-tree.md`.

## 5. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| CKH-AC-01 | Auth + zone code | mở `/cuc/:khuKey` | `#sc-cuc-khu` · title = zone name · face work default |
| CKH-AC-02 | Zone + infra OK | face work | KPI/ops/donut/office/summary từ GET · asOf hiển thị nếu có |
| CKH-AC-03 | User tap segArea | qs `mat=khu` | area face · routes[] hoặc `route.empty` |
| CKH-AC-04 | Tap KPI / legend / office / summary | navigate | → `cuc-ha-tang` topic (+id) · **không** embed detail body |
| CKH-AC-05 | Tap opsTile | navigate | → `cuc-van-hanh` · 4 metric từ zone counts |
| CKH-AC-06 | `available=false` | work face | emptyInfra / `—` · **cấm** hardcode KPI |
| CKH-AC-07 | No token | open | blank · **không** GET |
| CKH-AC-08 | GET fail / offline | catch | errLoad + btnRetry · Retry re-GET · **cấm** fake success |
| CKH-AC-09 | Dual | same flows | iOS sim + Android emulator chrome parity (Back / Segment / faces) |
| CKH-AC-10 | Back | navBack | pop parent · không invent board path trên owner |

## 6. Real-data bind (cite analy §A+§B)

| uiField | Source | API |
|---------|--------|-----|
| title | `CucZoneDetailDto.name` · state · code | `GET cuc/zones/{code}` |
| ops 4 metric | `patrolCount` `peopleCount` `incidentCount` `workCount` | same |
| area routes | `routes[]` {routeCode,routeName,segments} | same |
| asOf / available / KPI / donut / office / summary | `CucInfraOverviewDto` | `GET cuc/zones/{code}/infrastructure` |
| face | qs `mat` local | — |
| err / retry | local + re-GET | — |

Prefix: `mobile-bff/api/v1` · sameMobile yes · BFF proxy catch-all · **cấm ERP.*** · **cấm** invent path · map/progress: **none**.

Full: `specs/_data-analy/cuc-khu-real-data.md` · control-hint `specs/_data-analy/cuc-khu-control-hint.md`.

## 7. Control inventory (slim · Design)

Copy analy CKH-* : `navBack` `title` `segWork` `segArea` `asOf` `emptyInfra` `kpiKm`…`kpiUnit` `opsTile` `metric*` `secRoutes` `donutHost` `legendSlice` `secOffice` `officeRow` `sumNational` `sumExpress` `sumSection` `routeTitle` `routeName` `segmentKm` `routeEmpty` `skel` `errLoad` `btnRetry`.

## 8. PO decisions (open Q từ analy)

| Q | Decision |
|---|----------|
| Parent board `loadCucBoard` slug (dbvn vs supervise) | **Owner parent** `cuc` / `cuc-dbvn` · entry contract = zone card / deep-link → `cucPaths.khu(code)` (+ optional `state.name`). **Không** bind `GET /cuc/board` trên `cuc-khu`. Wire slug = parent feature task — **không** block DoR owner. |
| `tab.work` LOOKUP vs fallback | **LOOKUP** `CUC_LOOKUP_STATIC` keys `tab.work` / `tab.area` · fallback copy khớp web peer nếu key missing. |

## 9. Out of scope

- Ops dashboard 7-count · infra detail chart+rows (siblings)
- Board list · typed CRUD · export / Excel toolbar
- invent mobile-only khu API · ERP.* · mfeStdUrl · MapLibre / GIS trên slug
- re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`)

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| DoD | dual hub 2-face · control-map §7 · empty/error · sibling CTA |
| Cấm | invent toolbar/export · MapLibre · CRUD chrome · gộp sibling body |
| compact | `handoff/po-compact.md` |
| autoApprove | ON |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:po-cuc-khu-20261119-req-v1 |
| taskId | `task_365f36c8` |
| status | done |
| priorAnalyHash | sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102 |
