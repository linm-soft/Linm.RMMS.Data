# Real-data bind — cuc-thien-tai (mobile · Hub PCTT)

| | |
|---|---|
| feature | `cuc-thien-tai` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · **api none** · twin share page |
| taskId | `task_a13db312` |
| at | `2026-11-19T05:36:07.000Z` |
| bffAlign | khớp `cuc-thien-tai-bff-endpoints.md` · **api none** |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + assets) | `StormHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-thien-tai.md` | n/a — luôn có hero + 4 rows khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate login `next=` | — | login fail → `dang-nhap` |
| `derived` (focus) | `?focus=` → resolveTitleKey · scrollIntoView | missing focus → no scroll | — |
| `api` | **none** trên owner | — | — |

**Cấm** invent storm-hub / Forecast* API · in-app `demoItems` · mount listDeferred.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Phòng chống thiên tai | Text | LOOKUP `stormTitle` | **—** | — | yes | gap (native chưa ship) |
| heroPhoto | (storm hero) | Image | `—` | **—** asset `bg-storm-hq.jpg` | — | yes | gap |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | LOOKUP `stormDoc` | **—** (no nav) | — | yes | gap |
| rowDocSub | Các văn bản, chỉ thị… | Text | LOOKUP `stormDocSub` | **—** | — | yes | gap |
| rowForecast | Dự báo | PlaceholderRow | LOOKUP `stormForecast` | **—** | — | yes | gap |
| rowForecastSub | Thông tin dự báo… | Text | LOOKUP `stormForecastSub` | **—** | — | yes | gap |
| rowWork | Hoạt động | PlaceholderRow | LOOKUP `stormWork` | **—** | — | yes | gap |
| rowWorkSub | Công tác chuẩn bị… | Text | LOOKUP `stormWorkSub` | **—** | — | yes | gap |
| rowResult | Kết quả | PlaceholderRow | LOOKUP `stormResult` | **—** | — | yes | gap |
| rowResultSub | Tổng hợp, đánh giá… | Text | LOOKUP `stormResultSub` | **—** | — | yes | gap |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP `placeholder` | **—** | — | yes | gap |
| navBack | Quay lại | BackButton | — | **—** local → `cuc-dbvn` | — | yes | gap |

**Không** hàng list/count — packKind hub static · URL-MAP **api: —**. §B path khớp BFF table.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-activity')` | file cite trên | Dropdown cứng copy lệch web · invent NavLink `to` |

## §D — Map / vẽ

`map: none` — `heroPhoto` = decorative Image, **không** GIS engine / overlay trên slug này.

## §E — Progress / vòng đời

`progress: none` — placeholder rows cố định · không lifecycle entity.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + hero + 4 placeholder thật (LOOKUP)» |
| Design | control-map khớp §B · dual · reuse icons web |
| SA | **không** migration hub · giữ api none · twin share page |
| Dev iOS+Android | **không** mock list · bind LOOKUP + pending · auth gate · **cấm** invent list route |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/thien-tai` |
| Tap placeholder | giữ «Chưa có màn hình.» · **không** fake list |
| Twin chưa native | cùng page SSOT · enqueue riêng |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/thien-tai` | api none · URL-MAP |
| In-app `demoItems` / fake list | 4 rows cố định từ StormHub items[] |
| Mount listDeferred / invent Forecast* | giữ placeholder · paths «do not mount» |
| Bind `rpt-thien-tai` / reports/disasters | leaf khác |
| Gộp twin / child body vào slug | 1 action = 1 feature |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:36:07.000Z |
| versionGate | ok |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| taskId | `task_a13db312` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
