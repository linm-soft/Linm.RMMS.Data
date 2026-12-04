# Real-data bind — cuc-ke-hoach (mobile · Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `cuc-ke-hoach` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_1753d479` |
| at | `2026-11-18T23:05:00.000Z` |
| bffAlign | khớp `cuc-ke-hoach-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + chrome) | `PlanHubPage.tsx` · `HubCards.tsx` · Activity `lookupStatic.ts` · BY-URL api `—` · CTX `docs/context/features/cuc-ke-hoach.md` | n/a — luôn có title + planInfo + 4 zones khi signed-in | n/a — không GET |
| `derived` (auth gate) | staff shell / parent `cuc-dbvn` token · else login `next=/cuc/ke-hoach` | — | login fail → `dang-nhap` |
| `derived` (focus) | `URLSearchParams.focus` → open zone + scroll kid | — | ignore unknown focus |
| `api` (sibling only) | planInfo → `cuc-ke-hoach-thong-tin` GET work-orders | — | — |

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
| PO | DoD «màn mở = auth + title + planInfo nav + 4 zones + placeholder kids» |
| Design | control-map khớp §B · dual · reuse icons info/road/cal |
| SA | **không** migration hub · giữ api none · sibling list giữ work-orders |
| Dev | **không** mock list · bind LOOKUP + nav + accordion · **cấm** invent kid screens |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/ke-hoach` |
| Kid chưa có màn | pending copy · no-op tap |
| Sibling list lỗi | blocker trên `cuc-ke-hoach-thong-tin` · không trên hub |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/ke-hoach` | api none · BY-URL |
| Bind GET work-orders trên hub | sibling owner |
| Invent 12 kid BY-URL / NavLink | placeholder rows |
| In-app `demoItems` rows | LOOKUP + PlanHub structure |
| Toolbar / Excel export | hub · none |
| Twin auto-start | pending_confirm `hoat-dong-ke-hoach` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:05:00.000Z |
| contentHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
| taskId | `task_1753d479` |
