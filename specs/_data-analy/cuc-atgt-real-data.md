# Real-data bind — cuc-atgt (mobile · Hub ATGT)

| | |
|---|---|
| feature | `cuc-atgt` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · **api none** · twin share page |
| taskId | `task_5181928d` |
| at | `2026-11-19T06:44:31.000Z` |
| bffAlign | khớp `cuc-atgt-bff-endpoints.md` · **api none** |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + assets) | `SafetyHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-atgt.md` | n/a — luôn có hero + 2 rows khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate login `next=` | — | login fail → `dang-nhap` |
| `derived` (focus) | `?focus=` → resolveFocusTitleKey · scrollIntoView | missing focus → no scroll | — |
| `api` | **none** trên owner | — | — |

**Cấm** invent safety-hub / Safety* API · in-app `demoItems` · mount listDeferred.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | An toàn giao thông | Text | LOOKUP `safetyTitle` | **—** | — | yes | gap (native chưa ship) |
| heroPhoto | (safety hero) | Image | `—` | **—** asset `bg-safety-hq.jpg` | — | yes | gap |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | LOOKUP `safetyReport` | **—** (no nav) | — | yes | gap |
| rowReportSub | Tình hình tai nạn… | Text | LOOKUP `safetyReportSub` | **—** | — | yes | gap |
| rowResult | Kết quả xử lý | PlaceholderRow | LOOKUP `safetyResult` | **—** (no nav) | — | yes | gap |
| rowResultSub | Kết quả khắc phục… | Text | LOOKUP `safetyResultSub` | **—** | — | yes | gap |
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
| PO | DoD «màn mở = auth + hero + 2 placeholder thật (LOOKUP)» |
| Design | control-map khớp §B · dual · reuse icons web |
| SA | **không** migration hub · giữ api none · twin share page |
| Dev iOS+Android | **không** mock list · bind LOOKUP + pending · auth gate · **cấm** invent list route |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/atgt` |
| Tap placeholder | giữ «Chưa có màn hình.» · **không** fake list |
| Twin chưa native | cùng page SSOT · enqueue riêng |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/atgt` | api none · URL-MAP |
| In-app `demoItems` / fake list | 2 rows cố định từ SafetyHub items[] |
| Mount listDeferred / invent Safety* | giữ placeholder · paths «do not mount» |
| Bind asset tile ATGT / `cuc-tai-san` | leaf khác |
| Gộp twin / child body vào slug | 1 action = 1 feature |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:44:31.000Z |
| versionGate | ok |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| taskId | `task_5181928d` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
