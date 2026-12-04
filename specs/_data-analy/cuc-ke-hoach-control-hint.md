# Control hint — cuc-ke-hoach (mobile · Hub kế hoạch bảo trì `/cuc/ke-hoach`)

| | |
|---|---|
| feature | `cuc-ke-hoach` |
| title | Kế hoạch bảo trì |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_1753d479` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PlanHubPage.tsx` · zones `LAY-PLAN` / `PH-HUB` |
| ctx | `docs/context/features/cuc-ke-hoach.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/PlanHubPage.tsx` |
| webRoute | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` |
| webCommit | cite SCREEN-HISTORY / BY-URL `/cuc/ke-hoach` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T23:05:00.000Z` |
| thisAction | **Hub `/cuc/ke-hoach` only** · row planInfo nav + 4 zone accordion + placeholder kids · **cấm** gộp list/detail / invent kid screens |

**Cấm:** invent `api/v1/cuc/ke-hoach/*` · typed CRUD new_page · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · invent BY-URL cho 12 kid · gộp work-orders GET vào owner · toolbar/export Kind B.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-ke-hoach-bff-endpoints.md`](cuc-ke-hoach-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-ke-hoach-action-tree.md`](cuc-ke-hoach-action-tree.md) | 7 tree + share |
| [`cuc-ke-hoach-real-data.md`](cuc-ke-hoach-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PlanHubPage.tsx` · `data-zone=LAY-PLAN` · `data-zone-hub=PH-HUB` · `ActivityScreen` |
| Layout | `HubCards.tsx` · `ActivityScreen` + row/zone/kid styles |
| Lookup | `WebRmmsActivity/lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useActivityLabel` |
| Paths | `WebRmmsPhPlanInfo/paths.ts` · `planInfoListBase(pathname)` |
| Entry parent | `CucHomePage` / `cuc-dbvn` · HOME rowPlan → `/cuc/ke-hoach` |
| Focus | `?focus=planPeriodic\|planEmergency\|planZone{2..4}{Routine\|Periodic\|Sudden}` |
| URL-MAP / BY-URL | `/cuc/ke-hoach` · slug `cuc-ke-hoach` · kind **hub** · **api: —** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-CKH-NAV-01 | specs draft stub | Native route `/cuc/ke-hoach` · dual chrome | screen |
| GAP-MOB-CKH-DATA-01 | — | **api none** · LOOKUP + nav + accordion local | BFF |
| GAP-MOB-CKH-SIB-01 | list sibling live | row planInfo → `cuc-ke-hoach-thong-tin` | nav |
| GAP-MOB-CKH-PLACE-01 | 12 kids placeholder web | **giữ** placeholder · **cấm** invent slug | hub |
| GAP-MOB-CKH-CRUD-01 | — | **cấm** typed CRUD new_page (hub-only) | pack |

**OUT:** work-orders list/detail body · invent zone APIs · Excel/export · ERP · mfeStdUrl.

## UI control — `#sc-cuc-ke-hoach` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Kế hoạch bảo trì | Text / NavTitle | ≥16 | `LinmTopBar` / ActivityScreen | LOOKUP `planTitle` · icon `cal` |
| navBack | Quay lại | BackButton | — | TopBar leading | → `cuc-dbvn` |
| rowPlanInfo | Thông tin chung | HubRow / NavLink | label ≥16 | `LinmListRow` | → `cuc-ke-hoach-thong-tin` · `data-field=planInfo` · icon `info` tone blue · chevron |
| zone1 | Khu Quản lý đường bộ 1 | AccordionHeader | ≥16 | expand/collapse | LOOKUP `planZone1` · icon `road` · default open (no focus) |
| zone2 | Khu Quản lý đường bộ 2 | AccordionHeader | ≥16 | expand/collapse | LOOKUP `planZone2` |
| zone3 | Khu Quản lý đường bộ 3 | AccordionHeader | ≥16 | expand/collapse | LOOKUP `planZone3` |
| zone4 | Khu Quản lý đường bộ 4 | AccordionHeader | ≥16 | expand/collapse | LOOKUP `planZone4` |
| kidRoutine ×4 | Bảo dưỡng thường xuyên | PlaceholderRow | ≥16 | kid + pending | LOOKUP `planRoutine` · **không** NavLink |
| kidPeriodic ×4 | Sửa chữa định kỳ | PlaceholderRow | ≥16 | kid + pending | LOOKUP `planPeriodic` |
| kidEmergency ×4 | Sửa chữa đột xuất | PlaceholderRow | ≥16 | kid + pending | LOOKUP `planEmergency` |
| pendingCopy | Chưa có màn hình. | Text | 13 | caption | `t('placeholder')` · dưới mỗi kid |
| chevronZone | › / ▾ | Chrome | — | accordion | expanded = ▾ |
| chevronRow | › | Chrome | — | planInfo row | |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| planTitle | Kế hoạch bảo trì | Text | * | LOOKUP | |
| planInfo | Thông tin chung | HubRow | * | LOOKUP + nav | |
| planZone1..4 | Khu QLĐB 1..4 | Accordion | * | LOOKUP | local open state |
| planRoutine | Bảo dưỡng thường xuyên | PlaceholderRow | * | LOOKUP | ×4 zones |
| planPeriodic | Sửa chữa định kỳ | PlaceholderRow | * | LOOKUP | ×4 |
| planEmergency | Sửa chữa đột xuất | PlaceholderRow | * | LOOKUP | ×4 |
| placeholder | Chưa có màn hình. | Text | * | LOOKUP/FB | |
| focus | (query) | — | | URLSearchParams | open zone + scroll |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub. Shell stack = chrome — không segment body. Toolbar/export = **none** (hub).

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng `PH-HUB` / `#sc-cuc-ke-hoach` · cùng planInfo + 4 zones × 3 kids · cùng placeholder pending · cùng focus behavior. **Cấm** invent icon ngoài web · **cấm** NavLink trên kid placeholder.

## Tech factors

| Factor | Hub `cuc-ke-hoach` | Notes |
|--------|-------------------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | staff path · guest → login `next=/cuc/ke-hoach` (reuse auth chrome) |

## Hành vi

| Case | UI |
|------|-----|
| Guest open | Navigate login `next=/cuc/ke-hoach` (parent auth pattern) |
| Signed-in Appear | Title + planInfo row + 4 zones · default open zone1 · **không** GET |
| Tap planInfo | push `cuc-ke-hoach-thong-tin` (path theo pathname twin-aware) |
| Tap zone header | toggle accordion local |
| Tap kid placeholder | **no-op** / không route · giữ pending copy |
| `?focus=…` | setOpen đúng zone · scroll kid `data-focus=1` |
| Back | pop → `cuc-dbvn` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web PlanHub + BY-URL hub · api — · sibling list đã có analy. Twin hub = pending_confirm · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/ke-hoach` mở = title + planInfo nav + 4 accordion + placeholder kids · dual · auth |
| Gaps | PLACEHOLDER kids chưa có BY-URL · twin `hoat-dong-ke-hoach` pending_confirm |
| OUT | invent API · CRUD · ERP · mfeStdUrl · gộp list/detail · invent kid slugs |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
| taskId | `task_1753d479` |
| sources | PlanHubPage.tsx · HubCards.tsx · Activity lookupStatic · BY-URL `/cuc/ke-hoach` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
