# Control hint — hoat-dong-ke-hoach (mobile · Hub kế hoạch bảo trì `/hoat-dong/ke-hoach`)

| | |
|---|---|
| feature | `hoat-dong-ke-hoach` |
| title | [Mobile] Kế hoạch bảo trì (Hoạt động) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live · twin share |
| status | **confirmed** |
| taskId | `task_95e21434` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PlanHubPage.tsx` · zones `LAY-PLAN` / `PH-HUB` |
| ctx | `docs/context/features/hoat-dong-ke-hoach.md` · twin `cuc-ke-hoach.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/PlanHubPage.tsx` |
| webRoute | `/hoat-dong/ke-hoach` · twin `/cuc/ke-hoach` |
| webCommit | SCREEN-HISTORY / BY-URL `/hoat-dong/ke-hoach` · `18074c5bc11fa6749e9cb520a13c6dc37d0b850d` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T06:33:40.000Z` |
| thisAction | **Hub `/hoat-dong/ke-hoach` only** · row planInfo nav + 4 zone accordion + placeholder kids · **cấm** gộp list/detail / invent kid screens |

**Cấm:** invent `api/v1/hoat-dong/ke-hoach/*` · typed CRUD new_page · ERP.* · Domains/Master · mfeStdUrl · ship list từ demoItems · watermark · invent BY-URL cho 12 kid · gộp work-orders GET vào owner · toolbar/export Kind B · overwrite twin `cuc-ke-hoach`.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`hoat-dong-ke-hoach-bff-endpoints.md`](hoat-dong-ke-hoach-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`hoat-dong-ke-hoach-real-data.md`](hoat-dong-ke-hoach-real-data.md) | 6b bind §A–§F |
| [`hoat-dong-ke-hoach-action-tree.md`](hoat-dong-ke-hoach-action-tree.md) | 7 tree + share/reuse |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PlanHubPage.tsx` · `data-zone=LAY-PLAN` · `data-zone-hub=PH-HUB` · `ActivityScreen` |
| Layout | `HubCards.tsx` · Activity row/zone/kid styles |
| Lookup | `WebRmmsActivity/lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useActivityLabel` |
| Paths | `WebRmmsPhPlanInfo/paths.ts` · `planInfoListBase(pathname)` → twin list |
| Entry parent | `hoat-dong` · HOME rowPlan → `/hoat-dong/ke-hoach` |
| Focus | `?focus=planPeriodic\|planEmergency\|planZone{2..4}{Routine\|Periodic\|Sudden}` |
| Twin | `cuc-ke-hoach` · cùng PlanHubPage · analy **done** · **không** overwrite |
| URL-MAP / BY-URL | `/hoat-dong/ke-hoach` · slug `hoat-dong-ke-hoach` · kind **hub** · **api: —** |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub screen | `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` | packKind=`hub` |
| — | In-page tabs | `tabs: none` | Shell stack = chrome |
| — | Filter bar | `filter: none` | |
| — | Toolbar | `toolbar: none` | hub title + back |
| — | Toolbar export | `export: none` | pack hub · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-HDKH-NAV-01 | specs draft stub · twin cuc done | Native route `/hoat-dong/ke-hoach` · dual chrome · parent `hoat-dong` | screen |
| GAP-MOB-HDKH-DATA-01 | — | **api none** · LOOKUP + nav + accordion local | BFF |
| GAP-MOB-HDKH-SIB-01 | list sibling BY-URL yes · analy stub | row planInfo → `hoat-dong-ke-hoach-thong-tin` | nav |
| GAP-MOB-HDKH-PLACE-01 | 12 kids placeholder web | **giữ** placeholder · **cấm** invent slug | hub |
| GAP-MOB-HDKH-TWIN-01 | share PlanHubPage | cite `cuc-ke-hoach` · **không** overwrite twin | twin |
| GAP-MOB-HDKH-CRUD-01 | — | **cấm** typed CRUD new_page (hub-only) | pack |

**OUT:** work-orders list/detail body · invent zone APIs · Excel/export · ERP · mfeStdUrl · twin overwrite.

**Reuse:** LOOKUP_STATIC · PlanHub structure · `planInfoListBase` · auth chrome `dang-nhap` · twin pack cite.

## UI control — `#sc-hoat-dong-ke-hoach` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Kế hoạch bảo trì | Text / NavTitle | ≥16 | `LinmTopBar` / ActivityScreen | LOOKUP `planTitle` · icon `cal` |
| navBack | Quay lại | BackButton | — | TopBar leading | → `hoat-dong` |
| rowPlanInfo | Thông tin chung | HubRow / NavLink | label ≥16 | `LinmListRow` | → `hoat-dong-ke-hoach-thong-tin` · `data-field=planInfo` · icon `info` tone blue · chevron |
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
| planInfo | Thông tin chung | HubRow | * | LOOKUP + nav | twin path |
| planZone1..4 | Khu QLĐB 1..4 | Accordion | * | LOOKUP | local open state |
| planRoutine | Bảo dưỡng thường xuyên | PlaceholderRow | * | LOOKUP | ×4 zones |
| planPeriodic | Sửa chữa định kỳ | PlaceholderRow | * | LOOKUP | ×4 |
| planEmergency | Sửa chữa đột xuất | PlaceholderRow | * | LOOKUP | ×4 |
| placeholder | Chưa có màn hình. | Text | * | LOOKUP/FB | |
| focus | (query) | — | | URLSearchParams | open zone + scroll |

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng `PH-HUB` / `#sc-hoat-dong-ke-hoach` · cùng planInfo + 4 zones × 3 kids · cùng placeholder pending · cùng focus behavior · Back → `hoat-dong`. Design tạo `specs/hoat-dong-ke-hoach/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve. **Cấm** invent icon ngoài web · **cấm** NavLink trên kid placeholder.

## Tech factors

| Factor | Hub `hoat-dong-ke-hoach` | Notes |
|--------|--------------------------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | staff path · guest → login `next=/hoat-dong/ke-hoach` (reuse auth chrome) |

## Hành vi

| Case | UI |
|------|-----|
| Guest open | Navigate login `next=/hoat-dong/ke-hoach` |
| Signed-in Appear | Title + planInfo row + 4 zones · default open zone1 · **không** GET |
| Tap planInfo | push `hoat-dong-ke-hoach-thong-tin` (`planInfoListBase` twin) |
| Tap zone header | toggle accordion local |
| Tap kid placeholder | **no-op** / không route · giữ pending copy |
| `?focus=…` | setOpen đúng zone · scroll kid `data-focus=1` |
| Back | pop → `hoat-dong` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web PlanHub + BY-URL hub · api — · twin cuc analy done · sibling list BY-URL yes · pending_confirm sibling · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/hoat-dong/ke-hoach` mở = title + planInfo nav + 4 accordion + placeholder kids · dual · auth · Back → hoat-dong |
| Gaps | PLACEHOLDER kids chưa có BY-URL · sibling `hoat-dong-ke-hoach-thong-tin` pending_confirm |
| OUT | invent API · CRUD · ERP · mfeStdUrl · gộp list/detail · invent kid slugs · overwrite twin |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T06:33:40.000Z |
| versionGate | ok |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| status | confirmed |
| taskId | `task_95e21434` |
| sources | PlanHubPage.tsx · HubCards.tsx · Activity lookupStatic · paths.ts · BY-URL `/hoat-dong/ke-hoach` · twin cuc-ke-hoach |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
