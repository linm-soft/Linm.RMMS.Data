# Control hint — cuc-tuan-tuan-duong-detail (mobile · Cục Tuần đường · Chi tiết)

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | Chi tiết tuần đường |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_c1659201` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PatrolRoadDetailPage.tsx` `data-testid=cuc-tuan-tuan-duong-detail` zone `PH-10` |
| ctx | `docs/context/features/cuc-tuan-tuan-duong-detail.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPatrolRoad/PatrolRoadDetailPage.tsx` |
| webRoute | `/cuc/tuan/tuan-duong/:id` · twin `/hoat-dong/tuan/tuan-duong/:id` |
| webCommit | `098479516d30287aa5f6f50b1a4e7afb66063207` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T00:50:00.000Z` |
| thisAction | **Sheet RO patrol-session detail** · GET by id · hide-null fields + empty/retry · **cấm** write / check-in / gộp list |

**Cấm:** invent API ngoài `GET /patrol/sessions/{id}` · ERP.* · mfeStdUrl · ship fields từ mock · watermark · typed CRUD new_page · invent Kind B export/config · POST check-ins / journal trên slug.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tuan-tuan-duong-detail-bff-endpoints.md`](cuc-tuan-tuan-duong-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tuan-tuan-duong-detail-action-tree.md`](cuc-tuan-tuan-duong-detail-action-tree.md) | 7 tree + share |
| [`cuc-tuan-tuan-duong-detail-real-data.md`](cuc-tuan-tuan-duong-detail-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PatrolRoadDetailPage.tsx` · `data-testid=cuc-tuan-tuan-duong-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-patrol-road` |
| DTO / client | `PatrolSessionDto` · `patrolSessionsEndpoint.getById` |
| Lookup | `lookupStatic.ts` · `PATROL_ROAD_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `patrolRoadDetailPath` · `patrolRoadListBase` · `PATROL_ROAD_LOGIN` |
| Entry parent | `PatrolRoadListPage.tsx` row → `patrolRoadDetailPath(listBase, row.id)` |
| API | `GET /patrol/sessions/{id}` |
| BE | `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` GET `{id}` |
| URL-MAP | `/cuc/tuan/tuan-duong/:id` · slug `cuc-tuan-tuan-duong-detail` · kind **sheet** · `GET /patrol/sessions/{id}` |
| BY-URL | `cuc-tuan-tuan-duong-detail` · sheet · yes |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + PatrolRoadDetailPage + Patrol) | Surface |
|----|---------|----------------------------------------------|---------|
| GAP-MOB-CTTDD-NAV-01 | slug specs draft | Native route `/cuc/tuan/tuan-duong/:id` · RO sheet | screen |
| GAP-MOB-CTTDD-DATA-01 | — | GET `patrol/sessions/{id}` | BFF |
| GAP-MOB-CTTDD-TWIN-01 | twin hoat-dong | **reuse** same detail · **không** fork | share |
| GAP-MOB-CTTDD-CRUD-01 | — | **cấm** typed CRUD · sheet RO only · hide-null | pack |

**OUT:** POST/PUT/DELETE session · check-in write · invent path · ERP · export · filter bar · `—` filler khi empty.

## UI control — `#sc-cuc-tuan-tuan-duong-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết tuần đường | Text | ≥16 | `LinmTopBar` title | LOOKUP `patrolRoad.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → list `patrolRoadListBase` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `patrolRoad.loading` |
| emptyMiss | Không tìm thấy phiên tuần đường. | EmptyChrome | ≥16 | empty | LOOKUP `patrolRoad.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được danh sách tuần đường. | Toast | — | toast | LOOKUP `patrolRoad.loadError` (web SSOT copy) |
| field.code | Mã | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `code` · **hide-null** |
| field.type | Loại tuần | Text (RO) | 13 / ≥16 | `LinmDetailField` | `patrolType` · hide-null |
| field.route | Tuyến | Text (RO) | 13 / ≥16 | `LinmDetailField` | `shownRouteName(routeName, route)` |
| field.km | KM | Text (RO) | 13 / ≥16 | `LinmDetailField` | `chainageKmOnly(chainageSpanText(fromKm,toKm), route)` |
| field.status | Trạng thái | Text (RO) | 13 / ≥16 | `LinmDetailField` | `status` raw · hide-null |
| field.date | Ngày tuần | DateText (RO) | 13 / ≥16 | `LinmDetailField` | `plannedDate` ICT · hide-null |
| field.started | Bắt đầu | DateText (RO) | 13 / ≥16 | `LinmDetailField` | `startedAt` ICT · hide-null |
| field.user | Người tuần | Text (RO) | 13 / ≥16 | `LinmDetailField` | `userDisplayName \|\| userName \|\| assigneeCode` |
| field.zone | Khu | Text (RO) | 13 / ≥16 | `LinmDetailField` | `khuName \|\| zoneOrgName \|\| assigneeOrgName` |
| field.checkIns | Điểm tuần | Text (RO) | 13 / ≥16 | `LinmDetailField` | `checkInCount` string · hide-null · **cấm** nav nested P1 |
| field.coverage | Phủ sóng | Text (RO) | 13 / ≥16 | `LinmDetailField` | `{round(coveragePercent)}%` · display only |
| field.note | Ghi chú | Text (RO) | 13 / ≥16 | `LinmDetailField` | `note` · hide-null |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết tuần đường | Text | * | LOOKUP | |
| sessionId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed + empty · **không** GET |
| code | Mã | Text | | GET | hide-null |
| patrolType | Loại tuần | Text | | GET | |
| route | Tuyến | Text | | GET derived | |
| km | KM | Text | | GET derived | |
| status | Trạng thái | Text | | GET | |
| plannedDate | Ngày tuần | DateText | | GET | ICT |
| startedAt | Bắt đầu | DateText | | GET | ICT |
| user | Người tuần | Text | | GET derived | |
| zone | Khu | Text | | GET derived | |
| checkInCount | Điểm tuần | Text | | GET | count only |
| coveragePercent | Phủ sóng | Text | | GET | `{n}%` |
| note | Ghi chú | Text | | GET | |
| empty / retry | … | EmptyChrome / Button | | null / 4xx | |
| loading | Đang tải… | Progress | | in-flight | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet detail · không segment. Entry từ list `cuc-tuan-tuan-duong` row.

## § Demo dual

Cùng copy VN từ `PATROL_ROAD_LOOKUP_STATIC` · cùng `data-testid=cuc-tuan-tuan-duong-detail` / `#sc-cuc-tuan-tuan-duong-detail` · cùng zone `PH-10` · cùng auth gate · cùng RO hide-null fields. **Cấm** invent FAB / edit / export / check-in CTA không có trên web.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent filter bar |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Form write | **không** — page «RO · cấm write» | **cấm** POST/PUT/DELETE / check-ins trên slug |
| Grid Kind B | **không** | sheet fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | count only · **cấm** map embed P1 |
| camera | no | |
| offline | no | cần BFF GET · loading / empty / retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `PATROL_ROAD_LOGIN` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `PATROL_ROAD_LOGIN` |
| Missing id | failed + `detailMiss` + retry · **không** GET |
| null / 404 | `detailMiss` + retry |
| Network / 4xx | toast `loadError` + retry · **cấm** mock detail |
| Success | render non-empty fields only (hide-null) |
| Back | pop `patrolRoadListBase` |

## UNCLEAR

**none** — path live `GET patrol/sessions/{id}` · twin alias ownership · nested check-ins = siblings · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/tuan/tuan-duong/:id` mở = detail phiên tuần đường thật · hide-null · dual chrome · back list |
| Gaps | TWIN/EMPTY/HIDE-NULL · CTX-01 closed |
| OUT | invent path · CRUD · ERP · mfeStdUrl · export · WebView · check-in write |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T00:50:00.000Z` |
| versionGate | ok |
| contentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| webCommit | `098479516d30287aa5f6f50b1a4e7afb66063207` |
| status | done |
| taskId | `task_c1659201` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
