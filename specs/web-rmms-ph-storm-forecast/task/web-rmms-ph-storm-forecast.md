# Team lead — Task pack — web-rmms-ph-storm-forecast

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-forecast` |
| title | Dự báo (hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` · MFE Mobile |
| role | `team_lead` |
| status | `ready` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |
| sourceFormReady | `no` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` |
| taskId | `task_718ff15f` |
| writtenAt | `2026-11-14T11:35:00.000Z` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html` |
| mfeStdRoute | `/web-rmms-ph-storm-forecast` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| productHub | `/cuc/thien-tai` (+ twin `/hoat-dong/thien-tai`) |
| listRoute | `/cuc/thien-tai/du-bao` (+ twin) — **deferred P1** |
| design_confirm | `approve` |
| solution_confirm | `approve` |

## Goal (P1)

Giữ hub placeholder «Dự báo» trên Storm hub: **1 nút** row `forecast` / LOOKUP `stormForecast`+`stormForecastSub`+`placeholder`, `data-placeholder=1`, text «Chưa có màn hình.», **cấm Nav** sang list. Alias std `/web-rmms-ph-storm-forecast` = hub-focus stub. Live bind **none**. Không invent `Forecast*`, không bind disasters / `rpt-thien-tai` as forecast.

## route_confirm

| Route | Action | Owner |
|-------|--------|-------|
| `/cuc/thien-tai` | Keep StormHubPage · row `forecast` placeholder | Dev |
| `/hoat-dong/thien-tai` | Twin cùng StormHubPage nếu hàng có | Dev |
| `/web-rmms-ph-storm-forecast` | Mount hub-focus stub (= hub PH-STD) · **CLOSED Design** | Dev |
| `/cuc/thien-tai/du-bao` (+ twin) | **Do not mount P1** (deferred) | — |
| Auth gate | Chưa token → `/dang-nhap?next=<hub-path>` · giữ mở `/cuc` + `/cuc/duong-day-nong` | Dev |

## Out of scope (HARD)

- Live GET/POST/PUT/DELETE · invent `Forecast*` · bind disasters / Report peer as forecast
- Nav từ hub.forecast → list · mount list `/du-bao` P1
- Sibling doc / work / result · ERP.* · Web BFF client · Kind B filterBar / DES-GRID
- Step 4b / migration / entity mới · GPS · native
- Hardcode label VN (dùng `useFormOptions` web-rmms-activity / LOOKUP_STATIC)

## Open GAP (non-blocking P1)

| Id | State | Note |
|----|-------|------|
| GAP-PH-STORM-FORECAST-API | open | BE trước Live · Dev cấm invent |
| GAP-PH-DOMAIN-MAP | closed SA | Report/`report` ownership |
| GAP-PH-ROUTE-ALIAS | CLOSED Design | Dev mount hub-focus |

## Tasks T-*

### T-01 · Hub placeholder keep (PH-HUB / PH-HUB-TWIN)

| | |
|--|--|
| owner | `dev` |
| deps | — |
| zones | PH-HUB · PH-HUB-TWIN |
| do | Giữ row `forecast`: LOOKUP `stormForecast`+`stormForecastSub`+`placeholder` · `data-placeholder=1` · text «Chưa có màn hình.» · **cấm** onClick/Nav sang list · **cấm** đổi sibling doc/work/result |
| AC | Hub + twin (nếu có hàng) hiển thị đúng 1 nút forecast placeholder; peer siblings không bị chỉnh trong scope này |
| cite | design PH-HUB · po AC-HUB-01/02 · sa FormMode Placeholder |

### T-02 · Std alias hub-focus mount (PH-STD)

| | |
|--|--|
| owner | `dev` |
| deps | T-01 |
| zones | PH-STD · PH-00 |
| do | Mount `/web-rmms-ph-storm-forecast` → cùng hub-focus stub (Storm hub placeholder view); parity prototype reviewUrl; phone ≤430 |
| AC | `mfeStdUrl` render hub placeholder; không fake list; không Kind B chrome |
| cite | design ROUTE-ALIAS CLOSED · mfeStdRoute |

### T-03 · Auth gate + public keep (PH-AUTH / PH-PUBLIC)

| | |
|--|--|
| owner | `dev` |
| deps | T-01 |
| zones | PH-AUTH · PH-PUBLIC |
| do | Session: chưa token → replace `/dang-nhap?next=<path>`; giữ public `/cuc` + `/cuc/duong-day-nong` |
| AC | Deep-link hub/std không token → login với `next=`; public routes vẫn mở |
| cite | po/sa auth · AC-AUTH-01 · AC-PUB-01 |

### T-04 · Labels LOOKUP (no hardcode)

| | |
|--|--|
| owner | `dev` |
| deps | T-01 |
| zones | PH-HUB |
| do | Labels qua `useFormOptions` web-rmms-activity / LOOKUP_STATIC `stormForecast`+`stormForecastSub`+`placeholder` |
| AC | Không hardcode chuỗi VN ngoài LOOKUP; empty LOOKUP = fail visible (không silent invent) |
| cite | data_analy / po labels · AC-CAT-01 |

### T-05 · Negative: no Live / no invent / no list mount

| | |
|--|--|
| owner | `dev` |
| deps | T-01 · T-02 |
| zones | PH-LIST(deferred) · API |
| do | **Cấm** mount `/du-bao`; **cấm** call/bind disasters or Report peer as forecast; **cấm** invent Forecast* client/types; **cấm** write API; Step 4b skip |
| AC | Network tab P1: 0 forecast Live; list route không registered/mounted; no ERP.* import |
| cite | sa Live none · GAP-PH-STORM-FORECAST-API open · AC-API-01 |

### T-06 · Implement notes + QA handoff

| | |
|--|--|
| owner | `dev` → `qa` |
| deps | T-01…T-05 |
| do | Dev viết `implement/web-rmms-ph-storm-forecast.md` (diff paths + AC map). QA: scenarios hub/twin/std/auth/negative — E2E chỉ `/agent-qa*` |
| AC | implement MD đủ map T-01…T-05; qa/scenarios.md cover PH-HUB · PH-STD · PH-AUTH · negative list/Live |

## Dev constraints (cấm ERP.*)

- BE cite only: DOMAIN-MAP Report/`report` · peer `rpt-thien-tai` ≠ forecast · **cấm** disasters-as-forecast
- BFF: Mobile.Bff `mobile-bff/api/v1` only · **cấm** Web BFF
- formPattern: Mobile hub placeholder · N/A Modal/Slideout/Kind B
- filterBar / DES-GRID / DES-RPT: N/A
- Leave dirty: N/A · cấm `alert`

## Prior artifacts

| Role | Compact | Full |
|------|---------|------|
| data_analy | `handoff/data_analy-compact.md` | `_data-analy/features/web-rmms-ph-storm-forecast-control-hint.md` · `…-real-data.md` |
| po | `handoff/po-compact.md` | `po/requirement.md` |
| design | `handoff/design-compact.md` | `ui/design.md` · prototype |
| sa | `handoff/sa-compact.md` | `be/solution-discovery.md` |

## Next

1. `/agent-dev` — implement T-01…T-06 (no e2e ở Dev nếu policy localRoot khác)
2. `/agent-qa*` — E2E queued · scenarios
3. `/agent-review` — findings

## DoR team_lead

- [x] changeScope=edit_page · control-hint + real-data exist
- [x] prior confirmed: data_analy · po · design · sa
- [x] T-* đủ · route_confirm · out-of-scope HARD
- [x] compact `handoff/team_lead-compact.md`
- [x] STATUS step 3 → confirmed · lock released · next=dev pending
