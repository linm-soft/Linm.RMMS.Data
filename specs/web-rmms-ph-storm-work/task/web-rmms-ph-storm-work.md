# Team lead — Task pack — web-rmms-ph-storm-work

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-work` |
| title | Hoạt động phòng chống thiên tai (hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` · MFE Mobile |
| role | `team_lead` |
| status | `ready` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| sourceFormReady | `no` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` |
| taskId | `task_80115f87` |
| writtenAt | `2026-11-14T12:10:00.000Z` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html` |
| mfeStdRoute | `/web-rmms-ph-storm-work` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| productHub | `/cuc/thien-tai` (+ twin `/hoat-dong/thien-tai`) |
| listRoute | `/cuc/thien-tai/ung-pho` (+ twin) — **deferred P1** |
| design_confirm | `approve` |
| solution_confirm | `approve` |

## Goal (P1)

Giữ hub placeholder «Hoạt động» trên Storm hub: **1 nút** row `work` / LOOKUP `stormWork`+`stormWorkSub`+`placeholder`, `data-placeholder=1`, text «Chưa có màn hình.», **cấm Nav** sang list. Alias std `/web-rmms-ph-storm-work` = hub-focus stub. Live bind **none**. Không invent StormWork*, không bind `report/disasters` (rpt-thien-tai) as storm-work.

## route_confirm

| Route | Action | Owner |
|-------|--------|-------|
| `/cuc/thien-tai` | Keep StormHubPage · row `work` placeholder | Dev |
| `/hoat-dong/thien-tai` | Twin cùng StormHubPage nếu hàng có | Dev |
| `/web-rmms-ph-storm-work` | Mount hub-focus stub (= hub PH-STD) · **CLOSED Design** | Dev |
| `/cuc/thien-tai/ung-pho` (+ twin) | **Do not mount P1** (deferred) | — |
| Auth gate | Chưa token → `/dang-nhap?next=<hub-path>` · giữ mở `/cuc` + `/cuc/duong-day-nong` | Dev |

## Out of scope (HARD)

- Live GET/POST/PUT/DELETE · invent `StormWork*` · bind `GET …/report/disasters` as storm-work
- Nav từ hub.work → list · mount list `/ung-pho` P1
- Sibling doc / forecast / result · ERP.* · Web BFF client · Kind B filterBar / DES-GRID
- Step 4b / migration / entity mới · GPS · native
- Hardcode label VN (dùng `useFormOptions` web-rmms-activity / LOOKUP_STATIC)

## Open GAP (non-blocking P1)

| Id | State | Note |
|----|-------|------|
| GAP-PH-STORM-WORK-API | open | BE trước Live · Dev cấm invent |
| GAP-PH-DOMAIN-MAP | closed SA | Report ownership |
| GAP-PH-ROUTE-ALIAS | CLOSED Design | Dev mount hub-focus |

## Tasks T-*

### T-01 · Hub placeholder keep (PH-HUB / PH-HUB-TWIN)

| | |
|--|--|
| owner | `dev` |
| deps | — |
| zones | PH-HUB · PH-HUB-TWIN |
| do | Giữ row `work`: LOOKUP `stormWork`+`stormWorkSub`+`placeholder` · `data-placeholder=1` · text «Chưa có màn hình.» · **cấm** onClick/Nav sang list · **cấm** đổi sibling doc/forecast/result |
| AC | Hub + twin (nếu có hàng) hiển thị đúng 1 nút work placeholder; peer siblings không bị chỉnh trong scope này |
| cite | design PH-HUB · po AC-HUB · sa FormMode Placeholder |

### T-02 · Std alias hub-focus mount (PH-STD)

| | |
|--|--|
| owner | `dev` |
| deps | T-01 |
| zones | PH-STD · PH-00 |
| do | Mount `/web-rmms-ph-storm-work` → cùng hub-focus stub (Storm hub placeholder view); parity prototype reviewUrl; phone ≤430 |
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
| cite | po/sa auth |

### T-04 · Labels LOOKUP (no hardcode)

| | |
|--|--|
| owner | `dev` |
| deps | T-01 |
| zones | PH-HUB |
| do | Labels qua `useFormOptions` web-rmms-activity / LOOKUP_STATIC `stormWork`+`stormWorkSub`+`placeholder` |
| AC | Không hardcode chuỗi VN ngoài LOOKUP; empty LOOKUP = fail visible (không silent invent) |
| cite | data_analy / po labels |

### T-05 · Negative: no Live / no invent / no list mount

| | |
|--|--|
| owner | `dev` |
| deps | T-01 · T-02 |
| zones | PH-LIST(deferred) · API |
| do | **Cấm** mount `/ung-pho`; **cấm** call/bind disasters as storm-work; **cấm** invent StormWork* client/types; **cấm** write API; Step 4b skip |
| AC | Network tab P1: 0 storm-work Live; list route không registered/mounted; no ERP.* import |
| cite | sa Live none · GAP-PH-STORM-WORK-API open |

### T-06 · Implement notes + QA handoff

| | |
|--|--|
| owner | `dev` → `qa` |
| deps | T-01…T-05 |
| do | Dev viết `implement/web-rmms-ph-storm-work.md` (diff paths + AC map). QA: scenarios hub/twin/std/auth/negative — E2E chỉ `/agent-qa*` |
| AC | implement MD đủ map T-01…T-05; qa/scenarios.md cover PH-HUB · PH-STD · PH-AUTH · negative list/Live |

## Dev constraints (cấm ERP.*)

- BE cite only: DOMAIN-MAP Report · `GET api/v1/report/disasters` · rpt-thien-tai ≠ storm-work
- BFF: Mobile.Bff `mobile-bff/api/v1` only · **cấm** Web BFF
- formPattern: Mobile hub placeholder · N/A Modal/Slideout/Kind B
- filterBar / DES-GRID / DES-RPT: N/A
- Leave dirty: N/A · cấm `alert`

## Prior artifacts

| Role | Compact | Full |
|------|---------|------|
| data_analy | `handoff/data_analy-compact.md` | `_data-analy/features/web-rmms-ph-storm-work-control-hint.md` · `…-real-data.md` |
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
