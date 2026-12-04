# Real-data bind — xac-nhan-tuyen

| | |
|---|---|
| feature | `xac-nhan-tuyen` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET `auth/profile` hydrate · POST `integration/users/me/route-confirm` · GET `integration/road-routes/search` |
| taskId | `task_2831f496` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `xac-nhan-tuyen.md` · URL-MAP `/xac-nhan-tuyen` · `RouteConfirmPage.tsx` · `roleGate.confirmMyRoute` · BFF users + enrich | 1 empty row (non-manager) · manager 0 rows OK | inline formError · **cấm** fake 200 |
| `api` | `GET integration/road-routes/search` · `RouteChainageField` | empty search list | toast/inline search fail |
| `derived` | `profile.routeRequired` → hint + validation | managerHint when false | — |
| `seedCite` | RMMS AppUser + UserRouteSegments / confirm history | empty OK first confirm | Dev/QA seed nếu AC cần |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | — | local query | — | yes | yes |
| lead | (lead copy) | Text | — | local | — | yes | yes |
| isManager | Tôi là quản lý | Checkbox | — | GET profile.`isDeclaredManager` / write | `isManager` | yes | yes |
| routeHint | needOne / managerHint | Text hint | — | GET `routeRequired` | — | yes | yes |
| route.routeCode | Tuyến đường | Search | roadRoute | GET search · write segment | `segments[].routeCode` | yes | yes |
| route.kmFrom | Từ km | Number | — | hydrate / write | `segments[].kmFrom` | yes | yes |
| route.kmTo | Đến km | Number | — | hydrate / write | `segments[].kmTo` | yes | yes |
| route.locate | Lấy vị trí | Button | — | device · optional | — | yes | yes |
| addRoute | Thêm tuyến | Button secondary | — | local | — | yes | yes |
| removeRoute | Xóa tuyến | Button secondary | — | local | — | yes | yes |
| save | Xác nhận | Button primary | — | POST route-confirm | body | yes | yes |
| formError | (messages) | Text error | — | validation / API | — | yes | yes |
| back | (system) | BackButton | — | local nav | — | n/a | yes |

§B path **khớp** `xac-nhan-tuyen-bff-endpoints.md` — **không** invent xac-nhan-tuyen resource · **không** bind ERP.*

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| roadRoute | `GET integration/road-routes/search` | RMMS Integration road-routes | Invent mobile route master CRUD |
| Profile enrich | `GET auth/profile` | RMMS users/me gate | Invent ly-trinh / xac-nhan controller |
| Route confirm write | `POST integration/users/me/route-confirm` | DOMAIN Integration · `ConfirmRouteRequest` | App → RMMS host trực tiếp |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map screen |
| Tools | locate GPS optional trên chainage row (shared) |
| Layer | — |
| Load | GET profile + road-routes search |
| Save | POST route-confirm |
| Pick | route search · km from/to |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| needsRouteConfirm | RMMS gate | POST confirm | GET profile | shell entry |
| segments | RMMS UserRouteSegments | POST confirm | GET/POST | form rows |
| isDeclaredManager | RMMS user | POST `isManager` | GET/POST | checkbox |
| routeRequired | title RequireRouteConfirm / caps | admin title | GET profile | hint + validation |
| saving | local | user | POST | disable CTA |
| mode updating | query `cap-nhat=1` | nav sibling | — | title + back target |

`progress: none` entity workflow — một lần confirm stamps `RouteConfirmedAt`.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «confirm = POST thật» · manager optional · dual gaps · nav modes |
| Design | control sheet §B · multi-row chainage · hide tab bar · **cấm** export |
| SA | giữ Integration POST + enrich GET · **cấm invent** · DOMAIN Integration only |
| Dev iOS+Android | cùng §B · prefix mobile-bff · reuse chainage kit · resolve DEP-XNT |

## § Cấm

- Mock / `demoItems` / hardcode segments khi BFF OK → **GAP-MOB-REAL-02**  
- Invent xac-nhan-tuyen API · ERP.* · mfeStdUrl · WebView  
- Filter / export toolbar · typed CRUD  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:16:52.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-real-20261119a |
| status | done |
| taskId | task_2831f496 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
