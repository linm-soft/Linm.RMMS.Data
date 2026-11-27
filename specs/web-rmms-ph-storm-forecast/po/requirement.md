# PO — Requirement — web-rmms-ph-storm-forecast

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-forecast` |
| title | Dự báo |
| packKind | `list` (confirm) · **P1 = hub placeholder only** · list surface **deferred** |
| changeScope | `edit_page` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |
| writtenAt | `2026-11-14T11:20:30.000Z` |
| taskId | `task_0e08568d` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · phone `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** |
| mfeStdRoute | `/web-rmms-ph-storm-forecast` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| productHub | `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` |
| listTarget | `/cuc/thien-tai/du-bao` (+ twin) · **Out P1** — chờ API dự báo |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |

> PO chốt DoD / AC / Leave. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có API.  
> **HARD:** GAP API → **giữ** placeholder · **cấm** Nav list · **cấm** invent Forecast* · **cấm** đụng sibling · **cấm** re-scan demo.

## 1. Goal

Giữ đúng **1 nút** hub «Dự báo» (`id=forecast`) trên `StormHubPage`: nhãn LOOKUP `stormForecast` + `stormForecastSub`, dòng phụ «Chưa có màn hình.» (`placeholder`), `data-placeholder="1"`, **không** `to` / InAppLink. Alias review `/web-rmms-ph-storm-forecast` = hub-focus stub. List `/du-bao` **không** mount P1.

## 2. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame ≤430 | Layout Mobile · **cấm** desktop Kind B / native |
| PH-HUB | `/cuc/thien-tai` | Row `forecast` giữ placeholder + nhãn tờ · **cấm** Nav |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | Cùng 1 nút nếu hàng có · **cấm** đụng sibling |
| PH-LIST | `/cuc/thien-tai/du-bao` | **deferred** · Out P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/du-bao` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-forecast` | Alias review · hub-only |
| PH-AUTH | `/dang-nhap?next=<path>` | Guest chưa token → replace |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hub.doc / work / result · invent Forecast*Controller · ERP filter bar · Web BFF · mock list · GPS · legacy activity routes từ hub · POST/PUT/DELETE.

## 3. Inventory → AC map

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.forecast | Placeholder | AC-HUB-01 · LOOKUP `stormForecast`/`stormForecastSub` · `data-placeholder="1"` · no `to` |
| hub.placeholder | Text RO | AC-HUB-02 · LOOKUP `placeholder` «Chưa có màn hình.» giữ |
| hub.doc/work/result | — | AC-LEAVE-01 · **OUT** sibling |
| list.* | — | AC-LIST-DEF · N/A P1 · deferred |
| auth.gate | Navigate | AC-AUTH-01 · `next=` khi surface cần token |
| public.keep | — | AC-PUB-01 · `/cuc` + hotline không đổi |

## 4. Grid AC (packKind=list)

| id | Rule | P1 |
|----|------|----|
| GRID-01 | List surface `/cuc/thien-tai/du-bao` | **N/A deferred** — GAP-PH-STORM-FORECAST-API · `sourceFormReady=no` |
| GRID-02 | Columns / sort / page | **N/A** — no list mount |
| GRID-03 | Empty / error list | **N/A** — no Live bind |
| GRID-04 | filterBar Kind B / DES-GRID-* | **N/A** — phone hub · không Kind B |
| GRID-05 | Write / CRUD grid | **Out** — cấm POST/PUT/DELETE |
| HUB-GRID-PROXY | Hub row acts as list entry affordance | **PASS** chỉ khi giữ placeholder (không Nav) |

> Khi API dự báo sẵn sàng (role sau / rescan analy): Grid AC full + `sourceFormReady=yes` trước khi mở PH-LIST.

## 5. Acceptance criteria (P1)

| id | Given / When / Then |
|----|---------------------|
| AC-HUB-01 | Given hub `/cuc/thien-tai` (và twin nếu có hàng) · When render row `forecast` · Then nhãn từ LOOKUP `stormForecast`+`stormForecastSub` · `data-placeholder="1"` · **không** navigate list |
| AC-HUB-02 | Given cùng row · Then dòng phụ LOOKUP `placeholder` = «Chưa có màn hình.» |
| AC-STD-01 | Given `/web-rmms-ph-storm-forecast` · Then hub-focus / prototype review · **không** mount list `/du-bao` |
| AC-AUTH-01 | Given guest trên surface cần auth · When vào · Then replace `/dang-nhap?next=<path>` |
| AC-PUB-01 | Given `/cuc` và `/cuc/duong-day-nong` · Then vẫn mở (không siết gate) |
| AC-API-01 | Given P1 · Then **không** GET Live forecast · **không** invent path · **không** Web BFF client |
| AC-LEAVE-01 | Given cùng hub · Then **không** đổi hàng `doc`/`work`/`result` |
| AC-LEAVE-02 | Given hub · Then **không** mở legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` |
| AC-CAT-01 | Given UI copy · Then chỉ LOOKUP_STATIC `web-rmms-activity` · **cấm** hardcode VN mới |
| AC-FRAME-01 | Given MFE Mobile · Then phone ≤430 · **cấm** iOS/Android native · **cấm** ERP Kind B modal |

## 6. Leave / Out of scope (HARD)

- Sibling placeholders doc / work / result
- Mount list `/du-bao` trước khi có API dự báo (SA + analy rescan)
- Invent Forecast* / Weather / StormAlert controller hoặc bịa GET
- ERP.* · Web BFF · demo-json / mock SSOT · GPS bắt buộc
- filterBar Kind B trên hub · `{feature}-filter-bar.md` skip
- Packet `new_page` + MFE Asset cwd — **bác** · scope = `edit_page` Mobile

## 7. Open GAPs (carry)

| id | Action |
|----|--------|
| GAP-PH-STORM-FORECAST-API | Giữ placeholder · SA/BE khi có surface đúng |
| GAP-PH-DOMAIN-MAP | SA thêm row slug khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | Design hub-focus prototype · Dev không mount list P1 |
| NOTE-SCOPE | changeScope=`edit_page` (không new_page) |
| NOTE-PEER-SIBLING | Out sibling |
| NOTE-OLD-ROUTE | Cấm legacy từ hub |

## 8. Handoff Design

- Phone 430 · zones PH-* · prototype + reviewUrl · **hub placeholder only** (không list UI)
- Sheet ref: `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only)
- Labels: LOOKUP keys only · control-map từ analy inventory
- mfeStdUrl review alias hub-focus

## 9. DoD PO

- [x] packKind=`list` confirm · P1 hub-only · Grid AC = N/A deferred
- [x] changeScope=`edit_page` · 1 nút · sourceFormReady=no
- [x] Screens + Leave + GAP carry
- [x] Copy inventory từ analy · **không** re-scan demo
- [x] Write `po/requirement.md` + `handoff/po-compact.md`
- [x] STATUS po → confirmed · Design pending

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T11:20:30.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
