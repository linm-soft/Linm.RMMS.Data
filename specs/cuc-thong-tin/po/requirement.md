# PO — Requirement — cuc-thong-tin

| | |
|--|--|
| Feature | `cuc-thong-tin` |
| Title | Thông tin về hệ thống đường bộ (Info hub Cục) |
| Lane | `mobile` · native iOS + Android |
| Role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web live `InfoHubPage.tsx` |
| formPattern | **N/A** (no form) |
| status | **confirmed** (autoApprove=ON) |
| taskId | `task_f01b3830` |
| prior | data_analy **confirmed** · contentHash skip |
| demo | **N/A** (STATUS · hash skip — **cấm** re-scan DemoRoot) |
| mfe / mfeStdUrl | — · **cấm** mfeStdUrl · **cấm** ERP.* |
| BFF / API | **none** · URL-MAP `/cuc/thong-tin` api `—` |
| e2eQa | ON — queued `/agent-qa*` only |

## Mục tiêu

Ship màn Info hub native `#sc-cuc-thong-tin` (`LAY-M2` · `data-testid=cuc-info`): auth gate + band ảnh + **đúng 3** HubRow LOOKUP → sibling slug. **1 action = 1 feature** — **cấm** gộp body `cuc-mang-luoi` / `cuc-tai-san` / `cuc-ban-do-so` vào slug này · **cấm** invent API hub · **cấm** Lưu/submit.

## Context / Demo inventory (hash skip · copy analy)

| ID | Path | Loại | Notes |
|----|------|------|-------|
| CTX-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-thong-tin.md` | feature CTX | P0 · từ analy |
| CH-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-control-hint.md` | controlHint | abs · mobile |
| RD-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-real-data.md` | real-data §A+§B | PASS static LOOKUP + auth |
| AT-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-action-tree.md` | action-tree | 3 siblings pending_confirm |
| BFF-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-bff-endpoints.md` | BFF | api none |
| DEM-01 | **N/A** | demo | STATUS demo N/A · web SSOT `InfoHubPage.tsx` |

**contentHash:** `sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba` · skillVersion `2026.11.15.2` · **GAP-PO-DEMO-RESCAN-01** không re-crawl.

## controlHint cite (inventory)

| id | label (VN) | controlHint | Size | notes |
|----|------------|-------------|------|-------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | ≥16 | LOOKUP `infoTitle` · shell/`LinmTopBar` |
| bandPhoto | (road band) | Image | full | `media/bg-info-road.jpg` · decorative · map:none |
| rowNet | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý | HubRow | ≥16 | → `cuc-mang-luoi` · LOOKUP `net` |
| rowNetSub | Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý | Text | 13 | LOOKUP `netSub` |
| rowNetIcon | RoadMark | Icon | — | reuse web · **cấm** invent |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | ≥16 | → `cuc-tai-san` · LOOKUP `works` |
| rowWorksSub | Tra cứu thông tin, hiện trạng công trình | Text | 13 | LOOKUP `worksSub` |
| rowWorksIcon | BridgeMark | Icon | — | reuse web |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | ≥16 | → `cuc-ban-do-so` · LOOKUP `map` · `data-field=map` |
| rowMapSub | Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng | Text | 13 | LOOKUP `mapSub` |
| rowMapIcon | Pin | Icon | — | reuse web |
| rowChevron | › | Chrome | — | không route riêng |
| navBack | Quay lại | BackButton | — | → parent `cuc` |

**§ Tab index:** `tabs: none` (1 surface · 3 rows). Shell header = chrome.

**real-data §A/B:** static LOOKUP + auth derived · GET **—** mọi uiField · **cấm** invent `GET …/cuc/thong-tin` · **cấm** demoItems SSOT.

## § Screens + Pattern

| Screen | Zone | Pattern | Owner actions |
|--------|------|---------|---------------|
| S-HUB | `#sc-cuc-thong-tin` · `LAY-M2` · `cuc-info` | Hub (band + list rows) | Appear (auth) · tap 3 rows · Back |

**Tree (1 action = 1 feature):**

```
cuc → cuc-thong-tin (this pack · hub)
        ├── rowNet    → cuc-mang-luoi   (enqueue pending_confirm)
        ├── rowWorks  → cuc-tai-san     (enqueue pending_confirm)
        └── rowMap    → cuc-ban-do-so   (enqueue pending_confirm)
```

- Guest → reuse `dang-nhap` (`infoLogin` · `next=/cuc/thong-tin`) — **không** AC implement login form trên slug này (GAP-MOB-ACT-07).
- **Grid AC / Report AC:** **N/A** (packKind hub · không list/report).
- **Leave dirty:** **N/A** (không form).
- **peerStdUrl gợi ý:** N/A native · web peer `InfoHubPage` `/cuc/thong-tin` (parity copy/icons only).

## § Device AC

| ID | Given | When | Then |
|----|-------|------|------|
| AC-AUTH-01 | Chưa có access token | Mở `/cuc/thong-tin` / deep-link hub | Navigate login · `next=/cuc/thong-tin` · **không** hiện 3 rows |
| AC-AUTH-02 | Đã signed-in | Appear hub | Band + pageTitle LOOKUP + **đúng 3** HubRow (label+sub+icon) · **không** GET list/API hub |
| AC-NAV-01 | Signed-in trên hub | Tap rowNet | Push `cuc-mang-luoi` · **không** mở body net trên slug này |
| AC-NAV-02 | Signed-in trên hub | Tap rowWorks | Push `cuc-tai-san` |
| AC-NAV-03 | Signed-in trên hub | Tap rowMap | Push `cuc-ban-do-so` |
| AC-NAV-04 | Signed-in trên hub | Tap Back | Pop → parent `cuc` |
| AC-COPY-01 | Signed-in | So iOS vs Android / web LOOKUP | Cùng VN title · 3 labels · 3 subs · icons RoadMark/BridgeMark/Pin · zone `LAY-M2` |
| AC-TYPE-01 | Hub visible | Đo typography | Row label ≥16 · caption/sub **13** · **cấm** native system alert |
| AC-OFF-01 | Offline · đã auth | Mở hub | Hub vẫn mở (static) · band + 3 rows |
| AC-GPS-01 | — | — | GPS **không** yêu cầu trên slug này |
| AC-LEAVE-01 | — | — | Leave-dirty modal **N/A** |
| AC-NO-API-01 | Signed-in | Network inspector | **0** call invent info-hub/summary · api none |
| AC-NO-SUBMIT-01 | Hub | — | **Không** nút Lưu/Đăng nhập/submit trên owner slug |
| AC-PLACE-01 | Ship UI | — | **Cấm** watermark / «bản Gói N» / «gen realapp» (GAP-DEV-MOB-PLACEHOLDER-01) |

**Sibling AC:** CTA vẫn route đúng slug dù sibling chưa native — blocker theo feature sibling · **cấm** AC Lưu trên sibling trong pack này.

## § KPI / DoD

| Metric | Pass |
|--------|------|
| Auth gate | Guest → login next; signed-in → hub |
| Surface | Band + 3 rows LOOKUP parity web |
| Nav | 3 pushes + Back → `cuc` |
| API | none trên slug |
| Dual | iOS + Android cùng copy/zones |
| Scope | Không gộp sibling body · không invent API |

## Sibling enqueue (GAP-MOB-ACT-06 · cấm auto start)

| feature | status | from |
|---------|--------|------|
| `cuc-mang-luoi` | pending_confirm | rowNet |
| `cuc-tai-san` | pending_confirm | rowWorks |
| `cuc-ban-do-so` | pending_confirm | rowMap |

## Assign

| | |
|--|--|
| Next | Design · `/agent-design-mobile` (autoApprove chain) |
| later Dev | `/agent-dev-ios` + `/agent-dev-android` |
| OMS | N/A (map:none trên hub) |
| QA E2E | queued `/agent-qa*` — **cấm** e2e ở role PO |

## Open questions

**none** — UNCLEAR analy = none · hash skip PASS.

## Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-thong-tin` · **hub** |
| phase_from / phase_to | po → design |
| STATUS | **confirmed** (autoApprove=ON) |
| changeScope / formPattern | `new_page` · N/A |
| Context / Demo / DI | CTX-01 · DEM **N/A** · DI N/A |
| controlHint / real-data | CH-01 · RD-01 §A+§B PASS |
| Screens / Pattern / Tab | S-HUB `#sc-cuc-thong-tin` · Hub · `tabs: none` |
| Grid AC / Report AC / Leave | **N/A** / **N/A** / **N/A** |
| Device AC | AC-AUTH-* · AC-NAV-* · AC-COPY/TYPE/OFF · AC-NO-API/SUBMIT |
| peerStdUrl / reviewUrl | peer web InfoHub · reviewUrl = Design fills |
| APIs / BFF | **none** |
| siblings | 3 × pending_confirm |
| Open questions | none |
| Next AskQuestion | `design_confirm` (autoApprove) |
| compact | `handoff/po-compact.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:40:00.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
| sources | control-hint · real-data · action-tree · data_analy-compact · CTX |
