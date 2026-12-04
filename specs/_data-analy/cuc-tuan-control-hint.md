# Control hint — cuc-tuan (mobile · Cục · Hub tuần)

| | |
|---|---|
| feature | `cuc-tuan` |
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_0e59f289` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PatrolActivityPage.tsx` zones `LAY-PAT` · `PH-HUB` |
| ctx | `docs/context/features/cuc-tuan.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/PatrolActivityPage.tsx` |
| webRoute | `/cuc/tuan` · twin `/hoat-dong/tuan` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T03:10:13.000Z` |
| thisAction | **Hub `/cuc/tuan` only** · 2 live tiles → tuan-duong / tuan-kiem · **cấm** invent API / typed CRUD / gộp list body |

**Cấm:** invent API hub · invent tile ngoài 2 `to` web · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · gộp field `/tuan-duong` `/tuan-kiem`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tuan-bff-endpoints.md`](cuc-tuan-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tuan-action-tree.md`](cuc-tuan-action-tree.md) | 7 tree + share |
| [`cuc-tuan-real-data.md`](cuc-tuan-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PatrolActivityPage.tsx` · `data-zone=LAY-PAT` · `data-zone-hub=PH-HUB` · ShotList 2 items |
| Hub chrome | `HubCards.tsx` · `ActivityScreen` · `ShotList` · auth `hasAccessToken` · back `useActivityBase` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · PhPatrolRoad/Inspect `patrol*ListBase` · HUB `/cuc/tuan` |
| Entry parent | `cuc-dbvn` rowPatrol · deep-link `/cuc/tuan` · twin `/hoat-dong/tuan` |
| URL-MAP | `/cuc/tuan` · slug `cuc-tuan` · kind **hub** · **api: —** |
| BY-URL | `cuc-tuan` · hub · yes |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + PatrolActivityPage) | Surface |
|----|---------|-----------------------------------|---------|
| GAP-MOB-CTU-HUB-01 | slug specs draft · CTX thiếu | Native route `/cuc/tuan` · same hub RO | screen |
| GAP-MOB-CTU-HUB-02 | — | api none · LOOKUP + 2 live tiles | BFF |
| GAP-MOB-CTU-HUB-03 | — | tiles chỉ 2 `to` web · **cấm** invent thêm | pack |
| GAP-MOB-CTU-HUB-04 | — | children list already analy **done** | nav |

**OUT:** invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail · field hubs `/tuan-duong` `/tuan-kiem`.

## UI control — `#sc-cuc-tuan` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `patrolTitle` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `cuc-dbvn` (`/cuc/tuan`) · twin → `/hoat-dong` |
| tileRoad | Tuần đường | HubTile / NavLink | ≥16 | `LinmHubTile` | `id=road` · pic `a` · `to` → `cuc-tuan-tuan-duong` · zone PH-HUB |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | 13 | caption | LOOKUP `patrolRoadSub` |
| tileInspect | Tuần kiểm | HubTile / NavLink | ≥16 | `LinmHubTile` | `id=inspect` · pic `b` · `to` → `cuc-tuan-tuan-kiem` · zone PH-HUB |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | 13 | caption | LOOKUP `patrolInspectSub` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | * | LOOKUP `patrolTitle` | |
| tiles[].title | Tuần đường / Tuần kiểm | HubTile | * | LOOKUP | static · live `to` |
| tiles[].sub | mô tả | Text | * | LOOKUP | |
| tiles[].to | nav | NavLink | * | `patrolRoadListBase` / `patrolInspectListBase` | pathname-aware twin |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface hub · không segment. Entry từ `cuc-dbvn` / deep-link / twin.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zones `LAY-PAT` / `PH-HUB` / `#sc-cuc-tuan` · cùng 2 tiles + media bg-patrol-a/b · cùng auth gate. **Cấm** invent FAB / export / tile thứ 3.

## § Filter / toolbar (hub pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent Kind B |
| Toolbar export | **không** | **cấm** invent export |
| Grid Kind B | ShotList hub · không DES-GRID CRUD | giữ 2 hub tiles |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → `/dang-nhap?next=/cuc/tuan…` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `next=` current path+search (`/cuc/…`) · twin `/hoat-dong` → next `/cuc/dbvn` |
| Appear signed-in | Title + 2 tiles · **không** GET |
| Tap tileRoad | push `cuc-tuan-tuan-duong` (twin list khi `/hoat-dong`) |
| Tap tileInspect | push `cuc-tuan-tuan-kiem` |
| Back | pop → `cuc-dbvn` / `/hoat-dong` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:10:13.000Z |
| contentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| versionGate | ok |
| taskId | `task_0e59f289` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
