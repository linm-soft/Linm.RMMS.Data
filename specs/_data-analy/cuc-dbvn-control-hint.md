# Control hint — cuc-dbvn (mobile · Staff hub hoạt động Cục)

| | |
|---|---|
| feature | `cuc-dbvn` |
| title | Hoạt động quản lý, bảo trì đường bộ |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_cc8422d3` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `CucHomePage.tsx` `data-testid=cuc-home` `data-zone=LAY-HUB` |
| ctx | `docs/context/features/cuc-dbvn.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucHomePage.tsx` |
| webRoute | `/cuc/dbvn` · `CucHomePage` |
| webCommit | cite SCREEN-HISTORY / URL-MAP `/cuc/dbvn` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T20:51:33.000Z` |
| thisAction | **Hub `/cuc/dbvn` only** · 6 doors enqueue `pending_confirm` · **cấm** gộp child hub body |

**Cấm:** invent API dbvn-home · ERP.* · mfeStdUrl · ship list từ demoItems · watermark process · invent row `rootAsset` · gộp submit / child form vào slug này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-dbvn-bff-endpoints.md`](cuc-dbvn-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-dbvn-action-tree.md`](cuc-dbvn-action-tree.md) | 7 tree + share |
| [`cuc-dbvn-real-data.md`](cuc-dbvn-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `CucHomePage.tsx` · zones `LAY-HUB` · HOME[] 6 items · `ActivityHome` |
| Layout | `HubCards.tsx` · `ActivityHome` + `RowList` · hero `bg-home-hq.jpg` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` / `'web-rmms-cuc'` |
| Auth | `hasAccessToken()` · Navigate → `publicCucPaths.login` (`next=/cuc/dbvn`) |
| View chip | `useRoleGateProfile().canPickRole` · `CUC_VIEW_LABEL` → `/web-rmms-role-gate` |
| URL-MAP | `/cuc/dbvn` · slug `cuc-dbvn` · kind **hub** · **api: —** |
| Parent | `cuc` doorWork |

## UI control — `#sc-cuc-dbvn` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitleL1 | Hoạt động quản lý, | Text | ≥16 | shell title / `LinmTopBar` | LOOKUP `rootLine1` |
| pageTitleL2 | bảo trì đường bộ | Text | ≥16 | shell title line 2 | LOOKUP `rootLine2` |
| heroPhoto | (home hero) | Image | full | Image | `media/bg-home-hq.jpg` · decorative · **≠** map pack |
| rowPlan | Kế hoạch bảo trì | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-ke-hoach` · LOOKUP `rootPlan` |
| rowPlanSub | Lập, phê duyệt và theo dõi kế hoạch | Text | 13 | caption | LOOKUP `rootPlanSub` |
| rowPlanIcon | cal | Icon | — | reuse ActivityIcon `cal` | **cấm** invent |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-tuan` · LOOKUP `rootPatrol` |
| rowPatrolSub | Kiểm tra, phát hiện, xử lý, theo dõi hiện trạng | Text | 13 | caption | LOOKUP `rootPatrolSub` |
| rowPatrolIcon | tools | Icon | — | reuse ActivityIcon `tools` | |
| rowAccept | Nghiệm thu, thanh toán | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-nghiem-thu` · LOOKUP `rootAccept` |
| rowAcceptSub | Nghiệm thu khối lượng, hồ sơ, thanh toán | Text | 13 | caption | LOOKUP `rootAcceptSub` |
| rowAcceptIcon | tasks | Icon | — | reuse ActivityIcon `tasks` | |
| rowStorm | Phòng chống thiên tai | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-thien-tai` · LOOKUP `rootStorm` |
| rowStormSub | Theo dõi, cảnh báo, chỉ đạo ứng phó | Text | 13 | caption | LOOKUP `rootStormSub` |
| rowStormIcon | cloud | Icon | — | reuse ActivityIcon `cloud` | |
| rowSafety | An toàn giao thông | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-atgt` · LOOKUP `rootSafety` |
| rowSafetySub | Quản lý ATGT, khắc phục điểm đen, điểm tiềm ẩn tai nạn | Text | 13 | caption | LOOKUP `rootSafetySub` |
| rowSafetyIcon | shield | Icon | — | reuse ActivityIcon `shield` | |
| rowReport | Báo cáo, thống kê | HubRow / NavLink | label ≥16 | `LinmListRow` / hub row | → `cuc-bao-cao` · LOOKUP `rootReport` |
| rowReportSub | Tổng hợp, phân tích, báo cáo định kỳ | Text | 13 | caption | LOOKUP `rootReportSub` |
| rowReportIcon | chart | Icon | — | reuse ActivityIcon `chart` | |
| rowChevron | › | Chrome | — | chevron | không route riêng |
| viewChip | Cục đường bộ Việt Nam | Chip / NavLink | 13 | chrome chip | **optional** · chỉ khi `canPickRole` · → `web-rmms-role-gate` · **cấm** enqueue |
| navBack | Quay lại | BackButton | — | `LinmTopBar` | → parent `cuc` |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub (1 surface 6 rows). Shell stack header = chrome — không segment body.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zone `LAY-HUB` / `#sc-cuc-dbvn` · cùng 6 row labels/subs · cùng auth gate · cùng icons cal / tools / tasks / cloud / shield / chart. **Cấm** invent icon ngoài web · **cấm** thêm row `rootAsset`.

## Tech factors

| Factor | Hub `cuc-dbvn` | Notes |
|--------|----------------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no (hero decorative) | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/dbvn` |

## Hành vi

| Case | UI |
|------|-----|
| Guest open `/cuc/dbvn` | Navigate login `next=/cuc/dbvn` |
| Signed-in Appear | Hero + 6 rows · **không** GET list |
| Tap rowPlan | push `cuc-ke-hoach` |
| Tap rowPatrol | push `cuc-tuan` |
| Tap rowAccept | push `cuc-nghiem-thu` |
| Tap rowStorm | push `cuc-thien-tai` |
| Tap rowSafety | push `cuc-atgt` |
| Tap rowReport | push `cuc-bao-cao` |
| Tap viewChip (canPickRole) | push `web-rmms-role-gate` |
| Back | pop → `cuc` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · 6 sibling slug đã có URL-MAP.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth gate + 6 nav rows + LOOKUP copy parity + optional viewChip
- siblings `cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao` = pending_confirm (GAP-MOB-ACT-06)
- **cấm** AC Lưu/submit trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:51:33.000Z |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| sources | CucHomePage.tsx · HubCards.tsx · lookupStatic.ts · dashboardLinks.ts · URL-MAP `/cuc/dbvn` |
