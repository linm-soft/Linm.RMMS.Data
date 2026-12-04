# Real-data bind — cuc-dbvn (mobile · Staff hub hoạt động Cục)

| | |
|---|---|
| feature | `cuc-dbvn` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_cc8422d3` |
| at | `2026-11-18T20:51:33.000Z` |
| bffAlign | khớp `cuc-dbvn-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + assets) | `CucHomePage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-dbvn.md` | n/a — luôn có hero + 6 rows khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate `publicCucPaths.login` | — | login fail → màn `dang-nhap` |
| `derived` (viewChip) | `useRoleGateProfile().canPickRole` · `CUC_VIEW_LABEL` | ẩn chip nếu !canPickRole | — |
| `api` (sibling only) | rows → 6 child hubs | — | — |

**Cấm** invent dbvn-home/summary API · in-app `demoItems` làm SSOT list · invent row `rootAsset`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitleL1 | Hoạt động quản lý, | Text | LOOKUP `rootLine1` | **—** | — | yes | gap (native chưa ship) |
| pageTitleL2 | bảo trì đường bộ | Text | LOOKUP `rootLine2` | **—** | — | yes | gap |
| heroPhoto | (home hero) | Image | `—` | **—** asset `bg-home-hq.jpg` | — | yes | gap |
| rowPlan | Kế hoạch bảo trì | HubRow | LOOKUP `rootPlan` | **—** (nav) | — | yes | gap |
| rowPlanSub | Lập, phê duyệt và theo dõi kế hoạch | Text | LOOKUP `rootPlanSub` | **—** | — | yes | gap |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow | LOOKUP `rootPatrol` | **—** (nav) | — | yes | gap |
| rowPatrolSub | Kiểm tra, phát hiện, xử lý, theo dõi hiện trạng | Text | LOOKUP `rootPatrolSub` | **—** | — | yes | gap |
| rowAccept | Nghiệm thu, thanh toán | HubRow | LOOKUP `rootAccept` | **—** (nav) | — | yes | gap |
| rowAcceptSub | Nghiệm thu khối lượng, hồ sơ, thanh toán | Text | LOOKUP `rootAcceptSub` | **—** | — | yes | gap |
| rowStorm | Phòng chống thiên tai | HubRow | LOOKUP `rootStorm` | **—** (nav) | — | yes | gap |
| rowStormSub | Theo dõi, cảnh báo, chỉ đạo ứng phó | Text | LOOKUP `rootStormSub` | **—** | — | yes | gap |
| rowSafety | An toàn giao thông | HubRow | LOOKUP `rootSafety` | **—** (nav) | — | yes | gap |
| rowSafetySub | Quản lý ATGT, khắc phục điểm đen, điểm tiềm ẩn tai nạn | Text | LOOKUP `rootSafetySub` | **—** | — | yes | gap |
| rowReport | Báo cáo, thống kê | HubRow | LOOKUP `rootReport` | **—** (nav) | — | yes | gap |
| rowReportSub | Tổng hợp, phân tích, báo cáo định kỳ | Text | LOOKUP `rootReportSub` | **—** | — | yes | gap |
| viewChip | Cục đường bộ Việt Nam | Chip | const `CUC_VIEW_LABEL` | **—** (nav optional) | — | yes | gap |

**Không** hàng list/count — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-activity')` | file cite trên | Dropdown cứng copy lệch web · invent `rootAsset` row |

## §D — Map / vẽ

`map: none` — `heroPhoto` = decorative Image, **không** GIS engine / overlay trên slug này.

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + hero + 6 rows thật (nav)» |
| Design | control-map khớp §B · dual · reuse icons web |
| SA | **không** migration hub · giữ api none · sibling giữ path URL-MAP |
| Dev | **không** mock row list · bind LOOKUP + nav slug · auth gate |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/dbvn` |
| !canPickRole | ẩn viewChip |
| Sibling chưa native | CTA vẫn route đúng slug · blocker theo feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/dbvn` | api none · URL-MAP |
| In-app `demoItems` rows | 6 rows cố định từ HOME[] |
| Invent row tài sản (`rootAsset`) | chỉ 6 id: plan/patrol/accept/storm/safety/report |
| Bind GET work-orders / sessions trên hub | sibling owners |
| Gộp child hub body vào slug | 1 action = 1 feature |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:51:33.000Z |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
