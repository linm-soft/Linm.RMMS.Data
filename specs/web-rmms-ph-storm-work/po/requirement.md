# PO — requirement — web-rmms-ph-storm-work

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-work` |
| title | Hoạt động phòng chống thiên tai |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| writtenAt | `2026-11-14T11:46:00.000Z` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-storm-work` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/ung-pho` **deferred** |
| twinHub | `/hoat-dong/thien-tai` · list twin **deferred** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| taskId | `task_e0abebe4` |

> PO chốt DoD / AC / Leave từ control-hint + real-data (§A+§B). **Cấm** re-scan demo. Design chốt prototype+reviewUrl. SA chốt DOMAIN-MAP khi có API. Dev **không** implement list/Nav P1.

## 1. Goal

Giữ đúng **1 nút** «Hoạt động» (`stormWork` / row `work`) trên hub thiên tai: nhãn LOOKUP tờ, `data-placeholder="1"`, dòng phụ «Chưa có màn hình.» — vì **chưa có API hoạt động ứng phó**. Không mở list, không bind Live, không đụng sibling.

## 2. changeScope & packKind

| | |
|--|--|
| changeScope | `edit_page` (packet `new_page` + Asset cwd = **sai** · Delta+CTX+STATUS+MFE = edit Mobile) |
| packKind | `list` (hub-focus · list surface **deferred**) |
| Grid AC (desktop DES-GRID / Kind B) | **N/A** — phone hub ≤430 · không filter-bar |
| Report AC | **N/A** — không report surface trên slug này |
| filterBar | **N/A** · skip `{feature}-filter-bar.md` |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | ≤430px · **cấm** desktop layout / native |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `work` · LOOKUP `stormWork`+`stormWorkSub` · giữ `data-placeholder="1"` · **cấm** `to` / Nav |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng 1 nút nếu hàng có · cùng rule placeholder |
| PH-LIST | `/cuc/thien-tai/ung-pho` | **deferred** · **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/ung-pho` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-work` | alias review / Design prototype hub-focus |
| PH-AUTH | `/dang-nhap?next=<path>` | guest chưa token → replace khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out zones:** sibling `doc`/`forecast`/`result` · legacy activity routes (`/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`) · map · write form.

## 4. Acceptance criteria

### AC-HUB (P1 — must)

1. Hub `/cuc/thien-tai` (và twin nếu có hàng) vẫn hiển thị đúng **1** nút Hoạt động (`id=work`).
2. Nhãn từ `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC keys `stormWork` + `stormWorkSub` — **cấm** hardcode VN mới.
3. Giữ `data-placeholder="1"` + text LOOKUP `placeholder` («Chưa có màn hình.»).
4. **Không** có `to` / InAppLink / Nav sang `/cuc/thien-tai/ung-pho` (hoặc twin list).
5. **Không** đụng hàng sibling `doc` / `forecast` / `result`.
6. Phone frame max-width 430px.

### AC-LIST (deferred — not P1)

7. List `/ung-pho` **không** mount cho đến khi SA/BE có API hoạt động ứng phó + real-data `sourceFormReady=yes`.

### AC-DATA (P1)

8. Live bind trên slug: **none** · `sourceFormReady=no`.
9. **Cấm** bind `GET api/v1/report/disasters` (hoặc mobile-bff proxy) như hoạt động ứng phó — cite only (báo cáo đã ghi ≠ storm-work).
10. **Cấm** invent `StormWork*` controller / DTO / mock list / demo-json SSOT.
11. **Cấm** POST/PUT/DELETE trên slug này P1.
12. **Cấm** ERP.* · **cấm** Web BFF client trên MFE Mobile.

### AC-AUTH (P1)

13. Chưa token → replace `/dang-nhap?next=<path>` khi vào surface cần auth.
14. Giữ public mở: `/cuc` + `/cuc/duong-day-nong`.

### AC-STD / Design handoff

15. `mfeStdUrl` `http://localhost:9301/web-rmms-ph-storm-work` = hub-focus review alias (không = list live).
16. Design: prototype phone + `reviewUrl` · zones PH-* · **không** list grid P1.

### AC-QA (queued `/agent-qa*`)

17. Assert placeholder + nhãn LOOKUP · không Nav · guest `next=` · public keep · không mock list.

## 5. Leave / Out of scope (HARD)

| Leave | Rule |
|-------|------|
| Sibling hub rows | **cấm** sửa `doc`/`forecast`/`result` |
| List mount | **cấm** `/ung-pho` (+ twin) P1 |
| Nav from placeholder | **cấm** |
| Live disasters bind | **cấm** as storm-work |
| Invent API | **cấm** StormWork* |
| Write APIs | **cấm** POST/PUT/DELETE |
| ERP.* / Web BFF | **cấm** |
| Kind B filter / desktop grid | **N/A** |
| GPS / map | **cấm** trên slug |
| Native iOS/Android | **cấm** |
| Demo HTML / mock SSOT | **cấm** |
| Hardcode VN labels | **cấm** — dùng LOOKUP keys |
| Legacy activity deep-links from hub | **cấm** |
| Optional `feature=` attr trên row | Dev optional meta only · **không** mở Nav |

## 6. Open GAPs (carry forward — không block PO DoR)

| id | Note | Owner next |
|----|------|------------|
| GAP-PH-STORM-WORK-API | Chưa API hoạt động ứng phó | SA/BE |
| GAP-PH-DOMAIN-MAP | Chưa row DOMAIN-MAP slug | SA khi có API |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias std | Design hub-focus · Dev no list |
| NOTE-SCOPE | packet new_page sai → edit_page | confirmed PO |
| NOTE-PEER-SIBLING | sibling out | Dev/QA |
| NOTE-NEAR-DISASTERS | disasters ≠ storm-work | SA/Dev |
| NOTE-LABEL-SHEET | giữ LOOKUP keys | Design/Dev |
| NOTE-OLD-ROUTE | legacy out | Dev |
| NOTE-MFE-FEATURE-ATTR | optional meta | Dev |

## 7. Handoff Design

- Phone 430 · zones PH-HUB (+ TWIN) placeholder card · PH-STD alias.
- Prototype + reviewUrl · **không** list/grid Kind B.
- Labels: LOOKUP `stormWork` / `stormWorkSub` / `placeholder`.
- Sheet ref (path only): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`.
- Prior analy: control-hint + real-data + `handoff/data_analy-compact.md`.

## 8. Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T11:46:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
