# Real-data bind — hoat-dong (mobile · Hub hoạt động)

| | |
|---|---|
| feature | `hoat-dong` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_b7ee0c01` |
| at | `2026-11-20T04:38:00.000Z` |
| status | **confirmed** |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · **api none** trên slug |
| bffAlign | khớp `hoat-dong-bff-endpoints.md` · **api none** |

Skill: GAP-MOB-REAL-01 · GAP-MOB-HD-HUB-* · GAP-LAY-HUB-7

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP + asset) | `ActivityHomePage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · URL-MAP api `—` · CTX | n/a — luôn 6 rows + hero | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → login next=`/cuc/dbvn` | — | login fail → `dang-nhap` |
| `api` (sibling only) | 6 rows → sibling hubs | — | blocker theo sibling |

**Cấm** invent home/summary API · in-app `demoItems` làm SSOT list · fake badge count.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Hoạt động quản lý, bảo trì đường bộ | Text | LOOKUP `rootLine1`/`rootLine2` | **—** | — | yes | gap |
| heroPhoto | (ảnh) | ImageHero | `—` | **—** asset | — | yes | gap |
| rowPlan | Kế hoạch bảo trì | HubRow | LOOKUP `rootPlan`/`rootPlanSub` | **—** (nav) | — | yes | gap |
| rowPatrol | Tuần đường / Tuần kiểm | HubRow | LOOKUP `rootPatrol`* | **—** (nav) | — | yes | gap |
| rowAccept | Nghiệm thu, thanh toán | HubRow | LOOKUP `rootAccept`* | **—** (nav) | — | yes | gap |
| rowStorm | Phòng chống thiên tai | HubRow | LOOKUP `rootStorm`* | **—** (nav) | — | yes | gap |
| rowSafety | An toàn giao thông | HubRow | LOOKUP `rootSafety`* | **—** (nav) | — | yes | gap |
| rowReport | Báo cáo, thống kê | HubRow | LOOKUP `rootReport`* | **—** (nav) | — | yes | gap |
| guestGate | (redirect) | Navigate | auth | **—** | next=`/cuc/dbvn` | yes | gap |

**Không** hàng list/count — packKind hub static · URL-MAP **api: —**.  
§B path **khớp** `hoat-dong-bff-endpoints.md` — **không** invent `hoat-dong` API.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS | file cite trên | Dropdown cứng copy lệch web |
| ActivityIcon names | closed | cal · tools · tasks · cloud · shield · chart | invent glyph |

## §D — Map / vẽ

`map: none` — hero = decorative Image, **không** GIS engine / overlay.

## §E — Progress / vòng đời

`progress: none` — không workflow state trên hub.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = hero + 6 rows thật (nav)» · AC auth gate · **không** row tài sản root |
| Design | control-map khớp §B · dual · reuse ActivityIcon · reviewUrl |
| SA | **không** migration hub · giữ api none · sibling giữ path URL-MAP |
| Dev iOS+Android | **không** mock row list · bind LOOKUP + nav slug · auth parity |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title | Hoạt động quản lý, / bảo trì đường bộ |
| Rows | 6 · order plan→patrol→accept→storm→safety→report |
| Hero | home HQ photo |
| Guest | redirect login |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở sau auth (static) |
| Chưa token | Navigate login · **không** partial hub |
| Sibling chưa native | CTA route đúng slug · blocker feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/hoat-dong/home` | api none · URL-MAP |
| In-app `demoItems` rows | 6 rows cố định từ web HUB |
| Row tài sản trên root | GAP-LAY-HUB-7 · owner `hoat-dong-tai-san` |
| Bind GET work-orders / sessions trên hub | sibling hubs / lists |
| Excel / FilterBar / export | pack hub none |
| Watermark «bản Gói N» | — |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T04:38:00.000Z |
| taskId | `task_b7ee0c01` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
