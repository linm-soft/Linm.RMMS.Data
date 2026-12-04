# Control hint — hoat-dong-tuan (mobile · Hub tuần Hoạt động `/hoat-dong/tuan`)

| | |
|---|---|
| feature | `hoat-dong-tuan` |
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live · twin share |
| status | **done** |
| taskId | `task_83f4328a` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PatrolActivityPage.tsx` · zones `LAY-PAT` · `PH-HUB` |
| ctx | `docs/context/features/hoat-dong-tuan.md` · twin `cuc-tuan.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/PatrolActivityPage.tsx` |
| webRoute | `/hoat-dong/tuan` · twin `/cuc/tuan` |
| webCommit | SCREEN-HISTORY / BY-URL `/hoat-dong/tuan` |
| byUrl | `BY-URL.md` · `hoat-dong-tuan` · hub · yes |
| urlMap | `URL-MAP.md` · `PatrolActivityPage` · **api: —** |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T09:59:29.000Z` |
| thisAction | **Hub `/hoat-dong/tuan` only** · 2 live ShotList tiles → tuan-duong / tuan-kiem · **cấm** invent API / typed CRUD / gộp list body |

**Cấm:** invent `api/v1/hoat-dong/tuan/*` · invent tile ngoài 2 `to` web · ERP.* · Domains/Master · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · FilterBar/export Kind B · gộp field `/tuan-duong` `/tuan-kiem` · overwrite twin `cuc-tuan`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`hoat-dong-tuan-bff-endpoints.md`](hoat-dong-tuan-bff-endpoints.md) | 6 BFF · **không invent** |
| [`hoat-dong-tuan-real-data.md`](hoat-dong-tuan-real-data.md) | 6b real-data |
| [`hoat-dong-tuan-action-tree.md`](hoat-dong-tuan-action-tree.md) | 7 tree + share |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PatrolActivityPage.tsx` · `data-zone=LAY-PAT` · `data-zone-hub=PH-HUB` · ShotList 2 items |
| Hub chrome | `HubCards.tsx` · `ActivityScreen` · `ShotList` · auth `hasAccessToken` · back `useActivityBase` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | PhPatrolRoad/Inspect `patrolRoadListBase` / `patrolInspectListBase` · hub twin `/hoat-dong/tuan` |
| Entry parent | `hoat-dong` rowPatrol · deep-link `/hoat-dong/tuan` |
| Twin | `cuc-tuan` · cùng `PatrolActivityPage` · analy **done** · **không** overwrite |
| URL-MAP | `/hoat-dong/tuan` · slug `hoat-dong-tuan` · kind **hub** · **api: —** |
| BY-URL | `hoat-dong-tuan` · hub · yes |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + PatrolActivityPage) | Surface |
|----|---------|-----------------------------------|---------|
| GAP-MOB-HDTU-HUB-01 | specs draft stub · CTX missing | Native route `/hoat-dong/tuan` · dual chrome · parent `hoat-dong` | screen |
| GAP-MOB-HDTU-HUB-02 | — | **api none** · LOOKUP + 2 live tiles | BFF |
| GAP-MOB-HDTU-HUB-03 | — | tiles chỉ 2 `to` web · **cấm** invent thêm | pack |
| GAP-MOB-HDTU-SIB-01 | sibling list STATUS draft | tile → `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` · pending_confirm | nav |
| GAP-MOB-HDTU-TWIN-01 | twin cuc-tuan done | cite share page · **không** overwrite twin | twin |
| GAP-MOB-HDTU-CRUD-01 | — | **cấm** typed CRUD new_page (hub-only) | pack |

**OUT:** invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail · field hubs `/tuan-duong` `/tuan-kiem` · twin overwrite.

**Reuse:** LOOKUP_STATIC · ShotList media bg-patrol-a/b · ActivityIcon `tools` · auth `dang-nhap` · twin pack cite.

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub screen | `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB` | packKind=`hub` |
| — | In-page tabs | `tabs: none` | Shell stack = chrome |
| — | Filter bar | `filter: none` | **cấm** invent Kind B |
| — | Toolbar | `toolbar: none` | hub title + back |
| — | Toolbar export | `export: none` | pack hub · **cấm invent** |

## UI control — `#sc-hoat-dong-tuan` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `patrolTitle` · icon `tools` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `hoat-dong` (`/hoat-dong/tuan`) |
| tileRoad | Tuần đường | HubTile / NavLink | ≥16 | `LinmHubTile` | `id=road` · pic `a` · `to` → `hoat-dong-tuan-tuan-duong` · zone PH-HUB · feature `web-rmms-ph-patrol-road` |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường, xử lý hư hỏng, đảm bảo giao thông | Text | 13 | caption | LOOKUP `patrolRoadSub` |
| tileInspect | Tuần kiểm | HubTile / NavLink | ≥16 | `LinmHubTile` | `id=inspect` · pic `b` · `to` → `hoat-dong-tuan-tuan-kiem` · zone PH-HUB · feature `web-rmms-ph-patrol-inspect` |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng, chất lượng công tác quản lý, bảo trì đường bộ | Text | 13 | caption | LOOKUP `patrolInspectSub` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | * | LOOKUP `patrolTitle` | |
| tiles[].title | Tuần đường / Tuần kiểm | HubTile | * | LOOKUP | static · live `to` |
| tiles[].sub | mô tả | Text | * | LOOKUP | |
| tiles[].to | nav | NavLink | * | `patrolRoadListBase` / `patrolInspectListBase` | pathname `/hoat-dong` → twin list paths |

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zones `LAY-PAT` / `PH-HUB` / `#sc-hoat-dong-tuan` · cùng 2 tiles + media bg-patrol-a/b · cùng auth gate · Back → `hoat-dong`. Design tạo `specs/hoat-dong-tuan/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve. **Cấm** invent FAB / export / tile thứ 3.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | sibling list / map |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | staff path · guest → login `next=/hoat-dong/tuan` (reuse auth chrome) |

## Hành vi

| Case | UI |
|------|-----|
| Guest open | Navigate login `next=/hoat-dong/tuan` |
| Appear signed-in | Title + 2 tiles · **không** GET |
| Tap tileRoad | push `hoat-dong-tuan-tuan-duong` (`patrolRoadListBase` → `/hoat-dong/tuan/tuan-duong`) |
| Tap tileInspect | push `hoat-dong-tuan-tuan-kiem` (`patrolInspectListBase` → `/hoat-dong/tuan/tuan-kiem`) |
| Back | pop → `hoat-dong` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web PatrolActivityPage + BY-URL hub · api — · twin cuc analy done · sibling list BY-URL yes · STATUS draft → pending_confirm · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/hoat-dong/tuan` mở = auth + title + 2 live tiles nav · dual · Back → hoat-dong |
| Gaps | sibling list `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` STATUS draft · pending_confirm |
| OUT | invent API · CRUD · ERP · mfeStdUrl · gộp list/detail · invent tile · overwrite twin |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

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

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
