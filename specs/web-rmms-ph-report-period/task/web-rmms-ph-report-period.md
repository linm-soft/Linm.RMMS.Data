# Team lead — Task — web-rmms-ph-report-period

> Status: **ready** · task `task_217c89a6` · writtenAt `2026-11-14T13:35:00.000Z`  
> packKind: **list** · changeScope: **edit_page** · sourceFormReady: **no**  
> skillVersion: `2026.09.05.03` · contentHash: `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b`  
> autoApprove: ON · e2eQa: queued (`/agent-qa*` only)

| | |
|--|--|
| Feature | `web-rmms-ph-report-period` |
| Title | Báo cáo định kỳ (hub placeholder) |
| Role | `team_lead` |
| Lane | `web` · MFE Mobile |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Report · **cấm ERP.*** |
| Product hub | `/cuc/bao-cao` (+ twin `/hoat-dong/bao-cao`) |
| mfeStdRoute | `/web-rmms-ph-report-period` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html` |

## Notes

- `changeScope=edit_page` · bác new_page / Asset cwd lệch packet
- formPattern: Mobile hub placeholder card · N/A ERP Kind B / Modal / filterBar
- Live bind: **none P1** · cấm invent `PeriodReport*` · cấm bind worklogs-as-định-kỳ · cấm POST/PUT/DELETE
- List `/cuc/bao-cao/dinh-ky` (+ twin): **deferred** · cấm Nav / mount list P1
- Labels: `useFormOptions` / LOOKUP_STATIC `web-rmms-activity` · keys `reportPeriod` + `placeholder` · **cấm** invent `reportPeriodSub` · **cấm** hardcode VN
- Sibling OUT: sudden / stat / chart / journal / inspect
- Step 4b / migration / entity: **none** @ SA · BE align skip @ team_lead
- Prior: data_analy · po · design · sa = **confirmed** · compact exists

## route_confirm

| Field | Value |
|-------|-------|
| product hub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` — **keep** (edit, not new product URL) |
| list | `/cuc/bao-cao/dinh-ky` (+ twin) — **deferred** · không mount P1 |
| std alias | `/web-rmms-ph-report-period` = **hub-focus stub** (Design CLOSED GAP-PH-ROUTE-ALIAS) |
| decision | `route_confirm=keep_hub` · không đăng ký URL product mới · std alias trỏ hub placeholder parity |

## Inventory → tasks

| id | label | controlHint | Dev |
|----|-------|-------------|-----|
| hub.period | reportPeriod | Placeholder | T-FE-01 |
| hub.placeholder | placeholder | Text RO | T-FE-01 |
| hub.sudden/stat/chart/journal/inspect | — | OUT | T-FE-01 (cấm đụng) |
| list.* | — | deferred | T-FE-02 (cấm mount) |
| auth.gate | login | Navigate | T-FE-03 |
| std.alias | PH-STD | hub-focus | T-FE-04 |

## T-* (Dev)

### T-FE-01 — Hub period placeholder (P0)

- **Where:** ReportHubPage · zone PH-HUB · path product `/cuc/bao-cao`
- **Do:** Giữ **1** tile `period` · LOOKUP `reportPeriod` · `data-placeholder=1` · text placeholder «Chưa có màn hình.» (LOOKUP `placeholder`) · **cấm** onClick Nav tới `/dinh-ky` hoặc mount list
- **Don't:** sibling tiles; invent API; hardcode VN; ERP.*
- **AC:** G-01..G-03/G-07/G-08 hub · RPT-05 · design reviewUrl parity · data-placeholder=1 visible
- **Deps:** design+sa confirmed
- **Owner:** Dev FE

### T-FE-02 — Twin hub + cấm list (P0)

- **Where:** PH-HUB-TWIN `/hoat-dong/bao-cao` · cùng ReportHubPage nếu hàng có
- **Do:** Cùng rule T-FE-01 trên twin · **cấm** mount `/cuc/bao-cao/dinh-ky` · `/hoat-dong/bao-cao/dinh-ky` P1
- **Don't:** Nav list; peer sibling enable
- **AC:** twin parity · list routes không mount từ hub period
- **Deps:** T-FE-01
- **Owner:** Dev FE

### T-FE-03 — Auth gate (P0)

- **Where:** PH-AUTH
- **Do:** Guest → replace `/dang-nhap?next=<path>` · giữ public `/cuc` + `/cuc/duong-day-nong`
- **Don't:** block hotline / public cuc
- **AC:** auth redirect next= đúng path hub/std
- **Deps:** —
- **Owner:** Dev FE

### T-FE-04 — STD alias hub-focus (P0)

- **Where:** PH-STD · mfeStdRoute `/web-rmms-ph-report-period`
- **Do:** Alias = hub-focus stub (cùng placeholder UI hub) · **không** list · optional `data-mfe-feature` meta (NOTE-MFE-FEATURE-ATTR)
- **Don't:** fake list grid; separate list page P1
- **AC:** `http://localhost:9301/web-rmms-ph-report-period` hiển thị hub placeholder parity
- **Deps:** T-FE-01
- **Owner:** Dev FE

### T-FE-05 — Labels LOOKUP only (P1)

- **Where:** hub tiles / placeholder text
- **Do:** `useFormOptions` web-rmms-activity · keys `reportPeriod` + `placeholder` only
- **Don't:** invent `reportPeriodSub`; hardcode chuỗi VN
- **AC:** label keys resolve · no VN literal mới
- **Deps:** T-FE-01
- **Owner:** Dev FE

### T-BE-* — N/A P1

- Live none · entity/migration none · cite-only nearest: `GET report/worklogs` · `GET report/maintenance-work-logs` (**≠** định kỳ · **cấm** bind)
- Re-open SA/BE khi GAP-PH-REPORT-PERIOD-API có contract thật

## Out of scope (P1)

- Live PeriodReport* / list định kỳ UI · Grid Kind B / LinErpListFilterBar · write CRUD · sibling report tiles · legacy bare activity routes · ERP.* / Web BFF client · Step 4b

## Gaps (carry)

| GAP | Action Dev |
|-----|------------|
| GAP-PH-REPORT-PERIOD-API | giữ placeholder · **cấm** invent / bind worklogs-as-định-kỳ |
| GAP-PH-SOURCE-FORM | sourceFormReady=no · không giả form nguồn |
| GAP-PH-ROUTE-ALIAS | CLOSED Design · implement hub-focus stub (T-FE-04) |
| GAP-PH-DOMAIN-MAP | CLOSED SA · slug → Report |
| NOTE-MFE-FEATURE-ATTR | optional meta @ Dev |

## Handoff Dev

1. Read compact: `handoff/team_lead-compact.md` + prior sa/design
2. Implement T-FE-01..05 only · **cấm** e2e / yarn start:std @ team_lead (QA queue)
3. Write `implement/web-rmms-ph-report-period.md` khi xong
4. Full refs: `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · prototype `ui/prototype/index.html`

## DoR team_lead

- [x] Prior data_analy/po/design/sa confirmed + compact
- [x] changeScope=edit_page · packKind=list
- [x] T-* đủ FE · BE N/A P1
- [x] route_confirm=keep_hub
- [x] compact ≤5KB written
- [x] STATUS patched · roles sau pending
