# Real-data bind — hoat-dong-ke-hoach (mobile · Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `hoat-dong-ke-hoach` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| changeScope | `new_page` |
| taskId | `task_95e21434` |
| status | **confirmed** |
| at | `2026-11-20T06:33:40.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | n/a · **api none** trên hub |
| bffAlign | khớp `hoat-dong-ke-hoach-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + chrome) | `PlanHubPage.tsx` · `HubCards.tsx` · Activity `lookupStatic.ts` · BY-URL api `—` · CTX `docs/context/features/hoat-dong-ke-hoach.md` | n/a — luôn có title + planInfo + 4 zones khi signed-in | n/a — không GET |
| `derived` (auth gate) | staff shell / parent `hoat-dong` token · else login `next=/hoat-dong/ke-hoach` | — | login fail → `dang-nhap` |
| `derived` (focus) | `URLSearchParams.focus` → open zone + scroll kid | — | ignore unknown focus |
| `derived` (twin path) | `planInfoListBase(pathname)` → `/hoat-dong/ke-hoach/thong-tin` | — | — |
| `api` (sibling only) | planInfo → `hoat-dong-ke-hoach-thong-tin` GET work-orders | — | — |

**Cấm** invent plan-hub/summary API · in-app `demoItems` làm SSOT · invent NavLink cho kid placeholder · bind work-orders trên hub.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP `planTitle` | **—** | — | yes | gap (native chưa ship) |
| rowPlanInfo | Thông tin chung | HubRow | LOOKUP `planInfo` | **—** (nav) | — | yes | gap |
| zone1 | Khu Quản lý đường bộ 1 | Accordion | LOOKUP `planZone1` | **—** | local open | yes | gap |
| zone2 | Khu Quản lý đường bộ 2 | Accordion | LOOKUP `planZone2` | **—** | local open | yes | gap |
| zone3 | Khu Quản lý đường bộ 3 | Accordion | LOOKUP `planZone3` | **—** | local open | yes | gap |
| zone4 | Khu Quản lý đường bộ 4 | Accordion | LOOKUP `planZone4` | **—** | local open | yes | gap |
| kidRoutine | Bảo dưỡng thường xuyên | PlaceholderRow | LOOKUP `planRoutine` | **—** | — | yes | gap |
| kidPeriodic | Sửa chữa định kỳ | PlaceholderRow | LOOKUP `planPeriodic` | **—** | — | yes | gap |
| kidEmergency | Sửa chữa đột xuất | PlaceholderRow | LOOKUP `planEmergency` | **—** | — | yes | gap |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP/FB `placeholder` | **—** | — | yes | gap |

**Không** hàng list/count/DTO — packKind hub static · URL-MAP **api: —**.

§B path **khớp** `hoat-dong-ke-hoach-bff-endpoints.md` — **không** invent hub API.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · Activity `lookupStatic.ts` / `useActivityLabel` | file cite trên | Dropdown cứng copy lệch web · invent kid routes |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

`progress: none` · accordion open = UI state only · **không** PATCH.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + title + planInfo nav + 4 zones + placeholder kids · Back → hoat-dong» |
| Design | control-map khớp §B · dual · reuse icons info/road/cal · zone `#sc-hoat-dong-ke-hoach` |
| SA | **không** migration hub · giữ api none · sibling list giữ work-orders |
| Dev iOS+Android | **không** mock list · bind LOOKUP + nav + accordion · twin path · **cấm** invent kid screens |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/hoat-dong/ke-hoach` |
| Kid chưa có màn | pending copy · no-op tap |
| Sibling list lỗi | blocker trên `hoat-dong-ke-hoach-thong-tin` · không trên hub |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title | Kế hoạch bảo trì |
| planInfo | Thông tin chung → list twin |
| Zones | Khu QLĐB 1..4 · zone1 default open |
| Kids | BD thường xuyên / SC định kỳ / SC đột xuất · «Chưa có màn hình.» |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/hoat-dong/ke-hoach` | api none · BY-URL |
| Bind GET work-orders trên hub | sibling owner |
| Invent 12 kid BY-URL / NavLink | placeholder rows |
| In-app `demoItems` rows | LOOKUP + PlanHub structure |
| Toolbar / Excel export | hub · none |
| Overwrite twin `cuc-ke-hoach` | cite share page |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T06:33:40.000Z |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| status | confirmed |
| taskId | `task_95e21434` |
