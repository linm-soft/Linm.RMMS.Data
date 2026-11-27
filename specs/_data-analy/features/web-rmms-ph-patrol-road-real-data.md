# Data-analy — real-data bind — web-rmms-ph-patrol-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-road` |
| title | Tuần đường — Live patrol sessions |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_b7fd4eaf` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| productRoute | `/cuc/tuan/tuan-duong` |
| domain | Patrol `patrol/sessions` · cite Auth · **cấm** invent PhPatrolRoad* |
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T08:33:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/tuan` hàng `road` → list `/cuc/tuan/tuan-duong` · twin `/hoat-dong/tuan` nếu có · Live GET sessions list/detail RO | Nút `patrolInspect` / placeholder khác · ERP.* · Web BFF · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `patrolRoad`/`patrolRoadSub` · bỏ pending trên hàng đã wire · auth `next=` · giữ `/cuc`+hotline | Mock list · hardcode VN · invent PhPatrolRoadController · bare `/tuan-duong` từ hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-patrol-road.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | patrol-road → sessions |
| `mfe` | `PatrolActivityPage` · `HubCards.ShotList` · activity lookup/paths | placeholder → wire | — |
| `api` | `GET patrol/sessions` · optional `GET …/{id}` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `MobileApiProxyController` → `api/v1/patrol/sessions` | 503 | retry |
| `domain-map` | Patrol `patrol` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `patrolSessionsEndpoint` · mobile-a History/hub | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.patrolRoad | patrolRoad / patrolRoadSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/tuan/tuan-duong` | yes | n/a |
| hub.wait | placeholder | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| hub.twin | same keys | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/tuan/tuan-duong` nếu twin | yes | n/a |
| list.search | search | Text/Search | copy | `…/patrol/sessions?search` | — | yes | n/a |
| list.patrolType | Tuần đường | Query | service cite | `…?patrolType=Tuần đường` | — | yes | n/a |
| list.code | code | Text RO | — | list item | — | yes | n/a |
| list.route | route / routeName | Text RO | — | list item | — | yes | n/a |
| list.status | status | Text RO | — | list item | — | yes | n/a |
| list.plannedDate | plannedDate | Text RO | — | list item | — | yes | n/a |
| list.user | userDisplayName | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | PatrolSessionDto RO | Text RO | — | `GET …/patrol/sessions/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/tuan/tuan-duong` | yes | n/a |

**Live path (HARD):** `GET http://localhost:5202/mobile-bff/api/v1/patrol/sessions`  
Query cite controller: `search` · `status` · `route` · `page` · `pageSize` · `fromDate` · `toDate` · `audience` · `patrolType` · `zoneOrgCode`.  
**Cấm** invent PhPatrolRoad domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** POST/PUT/DELETE trên slug này (create/update/check-in = peer out).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `patrolRoad`/`patrolRoadSub` | hardcode VN mới |
| patrol sessions | `GET mobile-bff/api/v1/patrol/sessions` | PatrolSessionsController | Dropdown cứng demo |
| patrol sessions detail | `GET …/patrol/sessions/{id}` | same | invent detail path |
| patrolType | query `Tuần đường` | `PatrolSessionService.AllowedPatrolTypes` | invent type code |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer map/check-in cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile · **cấm** GPS bắt buộc |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Tuần đường | PASS (doc) |
| Live GET patrol/sessions (+ optional {id}) | PASS cite API+BFF+endpoint |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD / check-in | **Out** P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Patrol row |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T08:33:00.000Z` · `changeScope=edit_page`
