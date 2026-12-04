# Team lead — Task — web-rmms-ph-report-sudden

> Status: **ready** · task `task_8b8691e1` · skillVersion `2026.09.05.03`  
> contentHash: `sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20`  
> autoApprove=ON · e2eQa=queued · sourceFormReady=no · changeScope=`edit_page`

| | |
|--|--|
| Feature | `web-rmms-ph-report-sudden` |
| Title | Báo cáo đột xuất (hub placeholder P1) |
| Role | `team_lead` |
| packKind | `list` (STATUS) · CTX `report` = note only |
| formPattern | Mobile hub placeholder · no ERP Kind B · no write |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Report · Mobile.Bff :5202 · **cấm ERP.*** |
| mfeStdRoute | `/web-rmms-ph-report-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-sudden` |
| product hub | `/cuc/bao-cao` (+ twin `/hoat-dong/bao-cao`) |
| prior | data_analy → po → design → sa **confirmed** |

## Scope / DoD (P1)

- Hub-only GAP placeholder: giữ tile `sudden` · LOOKUP `reportSudden` + `placeholder` · `data-placeholder=1` · text «Chưa có màn hình.» · **cấm** Nav tới list.
- Twin hub cùng 1 nút nếu hàng có · **cấm** sibling period/stat/chart/journal/inspect.
- List `/cuc/bao-cao/dot-xuat` (+ twin) **deferred** · **cấm** mount list P1.
- PH-STD `/web-rmms-ph-report-sudden` = hub-focus stub (Design CLOSED).
- Live bind **none P1** · **cấm** invent SuddenReport* · **cấm** bind worklogs-as-đột-xuất · **cấm** POST/PUT/DELETE.
- Auth: chưa token → `/dang-nhap?next=<path>` · giữ public `/cuc` + `/cuc/duong-day-nong`.
- Labels: `useFormOptions` web-rmms-activity · **cấm** hardcode VN · **cấm** invent `reportSuddenSub`.
- filterBar / Grid Kind B / GPS / legacy activity routes: **N/A Out**.
- Step 4b / entity / migration: **none** (SA).
- Phone max-width 430 · RPT-05 PASS · R1–R12 hub AC.

## route_confirm

| Field | Value |
|-------|-------|
| action | **confirm** existing alias |
| route | `/web-rmms-ph-report-sudden` |
| behavior | hub-focus stub → ReportHubPage sudden tile (không mount list) |
| product | `/cuc/bao-cao` (canonical hub) |
| twin | `/hoat-dong/bao-cao` (cùng ReportHubPage nếu có) |
| list | `/cuc/bao-cao/dot-xuat` deferred — **không** register P1 |
| owner | Dev (verify route table + std shell) |

## T-* assign

| id | owner | deps | zone / area | acceptance | notes |
|----|-------|------|-------------|------------|-------|
| T-01 | Dev | — | PH-HUB · hub.sudden | Tile sudden giữ `data-placeholder=1` · label `reportSudden` · text placeholder · **cấm** onNavigate/list | edit_page · ReportHubPage |
| T-02 | Dev | T-01 | PH-HUB-TWIN | Twin `/hoat-dong/bao-cao` cùng 1 nút nếu hàng có · **cấm** sibling tiles | same component |
| T-03 | Dev | — | PH-STD | Alias `/web-rmms-ph-report-sudden` hub-focus stub · std URL 9301 load hub sudden focus · **không** list | route_confirm |
| T-04 | Dev | T-01 | PH-AUTH · PH-PUBLIC | Auth gate `next=` · public `/cuc` + hotline giữ | session |
| T-05 | Dev | — | Live / API | **no** Live GET/write · **cấm** SuddenReport* · **cấm** worklogs-as-đột-xuất · cite-only OK | SA closed DOMAIN-MAP |
| T-06 | Dev | T-01 | Labels | `useFormOptions` web-rmms-activity · LOOKUP reportSudden+placeholder · no hardcode · no reportSuddenSub | |
| T-07 | Dev | T-01..T-06 | Chrome / phone | ≤430 · no filterBar · no Grid · no write toast invent · RPT-05 | optional NOTE-FEATURE-PROP meta |
| T-08 | QA | T-01..T-07 | scenarios | R1–R12 hub AC · STD hub-focus · auth/public · no Live · no sibling · no Nav list | e2e **chỉ** `/agent-qa*` |
| T-09 | Review | T-08 | findings | DoD hub-only · GAP open documented · no ERP.* | after QA |

## Out of scope (P1)

- List `/dot-xuat` (+twin) mount / CRUD / filters
- Invent API SuddenReport* · bind worklogs/maintenance-work-logs as đột xuất
- Sibling hub tiles · Kind B · filterBar · GPS · Step 4b
- ERP.* / Web BFF client

## Open GAP (non-blocking placeholder DoD)

| id | owner next | note |
|----|------------|------|
| GAP-PH-REPORT-SUDDEN-API | BE/SA re-pass trước Live | cấm invent · cấm worklogs-as-đột-xuất |
| GAP-PH-SOURCE-FORM | carry | sourceFormReady=no |
| GAP-PH-DOMAIN-MAP | **closed** SA | slug → Report |
| GAP-PH-ROUTE-ALIAS | **closed** Design | hub-focus · Dev verify T-03 |

## Handoff

- Dev: implement theo T-01..T-07 · **cấm** e2e/start:std ở Dev nếu policy roleOnly — QA chạy e2e.
- compact: `handoff/team_lead-compact.md`
- prior compact: data_analy · po · design · sa
- full: `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · control-hint · real-data

## Notes

- changeScope=`edit_page` (packet `new_page`+Asset bác)
- packKind=`list` (STATUS) · CTX report = note
- Live none P1 · demo N/A
