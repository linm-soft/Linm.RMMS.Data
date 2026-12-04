# Real-data bind — hoat-dong-tuan (mobile · Hub tuần Hoạt động)

| | |
|---|---|
| feature | `hoat-dong-tuan` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_83f4328a` |
| at | `2026-11-20T09:59:29.000Z` |
| bffAlign | khớp `hoat-dong-tuan-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + tiles) | `PatrolActivityPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhPatrol* paths · URL-MAP api `—` · CTX `docs/context/features/hoat-dong-tuan.md` · twin `cuc-tuan` | n/a — luôn có title + 2 tiles khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate login `next=/hoat-dong/tuan` | — | login fail → `dang-nhap` |
| `api` (sibling only) | tiles → list GET patrol/* | — | — |

**Cấm** invent hub/summary/tile API · in-app `demoItems` làm SSOT list · invent tile `to` ngoài web.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP `patrolTitle` | **—** | — | yes | gap (native chưa ship) |
| tileRoad | Tuần đường | HubTile / NavLink | LOOKUP `patrolRoad` | **—** (nav) | — | yes | gap |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | LOOKUP `patrolRoadSub` | **—** | — | yes | gap |
| tileInspect | Tuần kiểm | HubTile / NavLink | LOOKUP `patrolInspect` | **—** (nav) | — | yes | gap |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | LOOKUP `patrolInspectSub` | **—** | — | yes | gap |

**Không** hàng list/count API — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-activity')` | file cite trên | Dropdown cứng copy lệch web |

## §D — Map / vẽ

`map: none` — không GIS / overlay trên slug này (media bg-patrol decorative only).

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + title + 2 live tiles nav» |
| Design | control-map khớp §B · dual · reuse ActivityIcon tools + ShotList media |
| SA | **không** migration hub · giữ api none · sibling list giữ patrol/* |
| Dev | **không** mock invent tiles · bind LOOKUP + nav · auth gate |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/hoat-dong/tuan` |
| Sibling list chưa native | tile vẫn route đúng slug · blocker theo feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/hoat-dong/tuan` | api none · URL-MAP |
| Invent tile thứ 3 | parity web ShotList = 2 |
| Bind GET patrol/* trên hub | sibling list owners |
| Gộp list/detail / field hubs vào slug | 1 action = 1 feature |
| ERP.* · mfeStdUrl · overwrite twin | DOMAIN-MAP RMMS only · cite `cuc-tuan` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T09:59:29.000Z |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| versionGate | ok |
| taskId | `task_83f4328a` |
| status | done |
