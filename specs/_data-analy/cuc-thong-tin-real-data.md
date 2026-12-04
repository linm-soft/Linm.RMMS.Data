# Real-data bind — cuc-thong-tin (mobile · Info hub Cục)

| | |
|---|---|
| feature | `cuc-thong-tin` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_67966f65` |
| at | `2026-11-18T18:31:34.000Z` |
| bffAlign | khớp `cuc-thong-tin-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + assets) | `InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-thong-tin.md` | n/a — luôn có band + 3 rows khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate `publicCucPaths.infoLogin` | — | login fail → màn `dang-nhap` |
| `api` (sibling only) | rows → `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` | — | — |

**Cấm** invent info-hub/summary API · in-app `demoItems` làm SSOT list.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | LOOKUP `infoTitle` | **—** | — | yes | gap (native chưa ship) |
| bandPhoto | (road band) | Image | `—` | **—** asset `bg-info-road.jpg` | — | yes | gap |
| rowNet | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý | HubRow | LOOKUP `net` | **—** (nav) | — | yes | gap |
| rowNetSub | Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý | Text | LOOKUP `netSub` | **—** | — | yes | gap |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | LOOKUP `works` | **—** (nav) | — | yes | gap |
| rowWorksSub | Tra cứu thông tin, hiện trạng công trình | Text | LOOKUP `worksSub` | **—** | — | yes | gap |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | LOOKUP `map` | **—** (nav) | — | yes | gap |
| rowMapSub | Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng | Text | LOOKUP `mapSub` | **—** | — | yes | gap |

**Không** hàng list/count — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PUBLIC_LOOKUP_STATIC` (web-rmms-cuc-public) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-cuc-public')` | file cite trên | Dropdown cứng copy lệch web |

## §D — Map / vẽ

`map: none` — `bandPhoto` = decorative Image, **không** GIS engine / overlay trên slug này. GIS = sibling `cuc-ban-do-so`.

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + band + 3 rows thật (nav)» |
| Design | control-map khớp §B · dual · reuse icons web |
| SA | **không** migration hub · giữ api none · sibling giữ path URL-MAP |
| Dev | **không** mock row list · bind LOOKUP + nav slug · auth gate |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/thong-tin` |
| Sibling chưa native | CTA vẫn route đúng slug · blocker theo feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/thong-tin` | api none · URL-MAP |
| In-app `demoItems` rows | 3 rows cố định từ web |
| Bind GET road-routes / geojson trên hub | sibling owners |
| Gộp NetList / Asset / Map vào slug | 1 action = 1 feature |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:31:34.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
