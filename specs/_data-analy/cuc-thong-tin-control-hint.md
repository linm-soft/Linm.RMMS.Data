# Control hint — cuc-thong-tin (mobile · Info hub Cục)

| | |
|---|---|
| feature | `cuc-thong-tin` |
| title | Thông tin về hệ thống đường bộ (InfoHub) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_67966f65` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `InfoHubPage.tsx` `data-testid=cuc-info` `data-zone=LAY-M2` |
| ctx | `docs/context/features/cuc-thong-tin.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/InfoHubPage.tsx` |
| webRoute | `/cuc/thong-tin` · `CucInfoPage` / `InfoHubPage` |
| webCommit | cite SCREEN-HISTORY / URL-MAP `/cuc/thong-tin` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T18:31:34.000Z` |
| thisAction | **Hub `/cuc/thong-tin` only** · 3 rows enqueue `pending_confirm` · **cấm** gộp mang-luoi / tai-san / ban-do-so body |

**Cấm:** invent API info-hub · ERP.* · mfeStdUrl · ship list từ demoItems · watermark process · gộp submit / child form vào slug này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-thong-tin-bff-endpoints.md`](cuc-thong-tin-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-thong-tin-action-tree.md`](cuc-thong-tin-action-tree.md) | 7 tree + share |
| [`cuc-thong-tin-real-data.md`](cuc-thong-tin-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `InfoHubPage.tsx` · zones `LAY-M2` · PH-HUB rows · band photo |
| Lookup | `lookupStatic.ts` · `PUBLIC_LOOKUP_STATIC` |
| Paths | `paths.ts` · `publicCucPaths.info/net/works/map` · `infoLogin` |
| Auth | `hasAccessToken()` · Navigate → `infoLogin` |
| URL-MAP | `/cuc/thong-tin` · slug `cuc-thong-tin` · kind **hub** · **api: —** |
| Parent | `cuc` doorInfo |

## UI control — `#sc-cuc-thong-tin` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | ≥16 | shell title / `LinmTopBar` | LOOKUP `infoTitle` |
| bandPhoto | (road band) | Image | full | Image | `media/bg-info-road.jpg` · decorative |
| rowNet | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-mang-luoi` · LOOKUP `net` |
| rowNetSub | Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý | Text | 13 | caption | LOOKUP `netSub` |
| rowNetIcon | RoadMark | Icon | — | reuse web `RoadMark` | **cấm** invent |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-tai-san` · LOOKUP `works` |
| rowWorksSub | Tra cứu thông tin, hiện trạng công trình | Text | 13 | caption | LOOKUP `worksSub` |
| rowWorksIcon | BridgeMark | Icon | — | reuse web `BridgeMark` | |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-ban-do-so` · LOOKUP `map` · `data-field=map` |
| rowMapSub | Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng | Text | 13 | caption | LOOKUP `mapSub` |
| rowMapIcon | Pin | Icon | — | reuse web `Pin` | |
| rowChevron | › | Chrome | — | chevron | không route riêng |
| navBack | Quay lại | BackButton | — | `LinmTopBar` | → parent `cuc` |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub (1 surface 3 rows). Shell stack header = chrome — không segment body.

## § Demo dual

Cùng copy VN từ `PUBLIC_LOOKUP_STATIC` · cùng zone `LAY-M2` / `#sc-cuc-thong-tin` · cùng 3 row labels/subs · cùng auth gate · cùng icons RoadMark / BridgeMark / Pin. **Cấm** invent icon ngoài web.

## Tech factors

| Factor | Hub `cuc-thong-tin` | Notes |
|--------|---------------------|-------|
| GPS | no | sibling map |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no (band decorative) | sibling `cuc-ban-do-so` |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/thong-tin` |

## Hành vi

| Case | UI |
|------|-----|
| Guest open `/cuc/thong-tin` | Navigate login `next=/cuc/thong-tin` |
| Signed-in Appear | Band + 3 rows · **không** GET list |
| Tap rowNet | push `cuc-mang-luoi` |
| Tap rowWorks | push `cuc-tai-san` |
| Tap rowMap | push `cuc-ban-do-so` |
| Back | pop → `cuc` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · 3 sibling slug đã có URL-MAP.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth gate + 3 nav rows + LOOKUP copy parity
- siblings `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` = pending_confirm (GAP-MOB-ACT-06)
- **cấm** AC Lưu/submit trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:31:34.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
| sources | InfoHubPage.tsx · lookupStatic.ts · paths.ts · URL-MAP `/cuc/thong-tin` |
