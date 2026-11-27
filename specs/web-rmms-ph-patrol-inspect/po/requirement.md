# PO — requirement — web-rmms-ph-patrol-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-inspect` |
| title | Tuần kiểm — hub wire + Live findings RO |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| writtenAt | `2026-11-14T09:20:00.000Z` |
| taskId | `task_7a05ac3d` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** write P1 |
| phoneFrame | `max-width: 430px` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| productRoute | `/cuc/tuan/tuan-kiem` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/findings` · `patrol/sessions/{id}/reviewed-journal-lines` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| prior | data_analy **confirmed** · compact + control-hint + real-data §A+§B · hash skip |
| autoApprove | ON → Design gate auto-confirm khi DoR PASS |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e/start:std ở PO |

> PO **chốt** DoD nghiệp vụ + AC. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP.  
> **Cấm** re-scan demo / crawl CTX · hash skip analy · **cấm** invent PhPatrolInspect* · **cấm** POST/PUT/DELETE P1 · **cấm** hardcode VN mới · nhãn `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC `patrolInspect`+`patrolInspectSub`.

## 1. Mục tiêu (DoD)

1. **Một nút** trên hub `/cuc/tuan` hàng `inspect` (`patrolInspect` / `patrolInspectSub`): giữ nhãn + dòng phụ tờ · **bỏ** `placeholder` / «Chưa có màn hình.» · Nav → product list `/cuc/tuan/tuan-kiem`.
2. Twin `/hoat-dong/tuan` + list `/hoat-dong/tuan/tuan-kiem` **chỉ nếu** hàng đó có trên cùng page — cùng wire.
3. List Live **RO**: picker đợt `GET …/patrol/sessions?patrolType=Tuần kiểm` → `sessionId` bắt buộc · rồi `GET …/patrol/findings?sessionId=&page&pageSize` (+ optional status/route/findingKind) · kèm `GET …/sessions/{id}/reviewed-journal-lines` · detail `GET …/findings/{id}` RO.
4. Auth: chưa token → replace `/dang-nhap?next=<path>` · **giữ mở** `/cuc` + `/cuc/duong-day-nong`.
5. Phone frame ≤430 · empty/error toast + retry · **cấm** `window.alert` · **cấm** mock list khi BFF GET có.

## 2. Out of scope (Leave)

| Leave | Lý do |
|-------|-------|
| Nút `patrolRoad` / placeholder anh em | NOTE-PEER-ROAD · task khác |
| bare `/tuan-kiem` `/tuan-duong` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh` `/tai-san/danh-sach` từ hub | NOTE-OLD-ROUTE · peer field |
| POST/PUT/DELETE findings · recheck · sổ ký | NOTE-WRITE · P1 RO only |
| Invent `PhPatrolInspect*` controller / domain | GAP-PH-DOMAIN-MAP · cite Patrol findings + journal |
| Findings list **không** `sessionId` | GAP-PH-SESSION-ID · picker trước · **cấm** invent without-session |
| ERP.* · Web BFF client · Kind B filter bar · GPS bắt · Map | Mobile list · N/A / peer cite |
| Native iOS/Android · demo-json / mock SSOT | MFE Mobile web · demo N/A |
| Wire nút placeholder khác ngoài `patrolInspect` | 1 nút only |

## 3. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone | frame `max-width: 430px` |
| PH-HUB | `/cuc/tuan` | `PatrolActivityPage` · hàng `inspect` · LOOKUP `patrolInspect`+`patrolInspectSub` · Nav → list · **bỏ** pending copy |
| PH-TWIN | `/hoat-dong/tuan` · `/hoat-dong/tuan/tuan-kiem` | cùng nút nếu hàng có |
| PH-01 | `/cuc/tuan/tuan-kiem` | back → `/cuc/tuan` · title = copy `patrolInspect` |
| PH-02 | search / session picker | Select/List đợt `patrolType=Tuần kiểm` → `sessionId` · Text/Search optional |
| PH-03 | list | rows findings RO · code/kind/status/km/hangMuc/dueAt · pager · query `sessionId` |
| PH-04 | empty/error | empty catalog copy · toast retry · **cấm** alert |
| PH-05 | row tap | → `/:id` optional |
| PH-06 | sổ lines | `GET …/sessions/{id}/reviewed-journal-lines` RO (cùng đợt) |
| PH-10 | `/cuc/tuan/tuan-kiem/:id` | PatrolFindingDto RO · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/tuan/tuan-kiem` (hoặc path hiện tại) |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **không đổi** gate |

**Alias:** mfeStd `/web-rmms-ph-patrol-inspect` → product `/cuc/tuan/tuan-kiem` (GAP-PH-ROUTE-ALIAS — Design/Dev mount).

## 4. Grid AC (packKind=list)

| AC id | Given | When | Then |
|-------|-------|------|------|
| AC-G01 | Hub `/cuc/tuan` có hàng `inspect` | User tap `patrolInspect` | Navigate `/cuc/tuan/tuan-kiem` · **không** còn «Chưa có màn hình.» trên hàng đã wire |
| AC-G02 | Twin page có hàng tương đương | Tap cùng nhãn | Navigate `/hoat-dong/tuan/tuan-kiem` |
| AC-G03 | Đã auth · mở list · chưa chọn đợt | Mount PH-01/02 | Hiện picker sessions `patrolType=Tuần kiểm` · **chưa** gọi findings nếu thiếu `sessionId` |
| AC-G04 | User chọn đợt (`sessionId`) | Picker commit | GET `…/patrol/findings?sessionId=&page&pageSize` qua Mobile.Bff (+ optional status/route/findingKind) |
| AC-G05 | Có `sessionId` | Mount / refresh PH-06 | GET `…/patrol/sessions/{id}/reviewed-journal-lines` RO |
| AC-G06 | List có data | Render rows | Hiển thị code · findingKind · status · kmFrom/kmTo · hangMuc · dueAt (± route) RO |
| AC-G07 | User search / filter optional | Submit/debounce | Reload GET với query cite (không bỏ `sessionId`) |
| AC-G08 | API empty | Response empty | Empty state (catalog) · **không** mock rows |
| AC-G09 | API error / 503 | Fail GET | Toast + retry · **cấm** `window.alert` |
| AC-G10 | Chưa token · mở product/list | Enter route bảo vệ | Replace `/dang-nhap?next=<encoded path>` |
| AC-G11 | Khách vào `/cuc` hoặc hotline | Browse public | Vẫn mở · không force login |
| AC-G12 | Row tap (nếu detail on) | Tap row | Navigate `…/tuan-kiem/:id` · GET detail RO |
| AC-G13 | Detail mở | Back | Về list · giữ `sessionId`/filter hợp lệ |
| AC-G14 | Phone viewport | View any PH-* | Content trong frame ≤430 · **không** desktop Kind B filter bar |

**Filter bar:** N/A — phone session picker + single search · **cấm** LinErpListFilterBar / DES-GRID multi-field.

## 5. Bind / API (cite real-data §B)

| uiField | controlHint | Live |
|---------|-------------|------|
| hub.patrolInspect | Button/Nav | route `/cuc/tuan/tuan-kiem` |
| session.picker | Select/List | `GET …/patrol/sessions?patrolType=Tuần kiểm` → `sessionId` |
| list.sessionId | Query **required** | `GET …/patrol/findings?sessionId=` |
| list.search | Text/Search | optional query cite FindingListQuery |
| listRow fields | ListRow / Text RO | code · findingKind · status · km · hangMuc · dueAt |
| pager | Pager | `page` / `pageSize` |
| journal.lines | ListRow RO | `GET …/patrol/sessions/{id}/reviewed-journal-lines` |
| detail.* | Text RO | `GET …/patrol/findings/{id}` |
| auth.gate | Navigate | session · login `next=` |

**Live HARD:**  
`GET http://localhost:5202/mobile-bff/api/v1/patrol/findings?sessionId={id}&page&pageSize`  
`GET http://localhost:5202/mobile-bff/api/v1/patrol/sessions/{id}/reviewed-journal-lines`  
Picker: `GET …/patrol/sessions?patrolType=Tuần kiểm&search&page&pageSize`  
Detail: `GET …/patrol/findings/{id}`  
**Cấm:** invent domain · ERP.* · fake GPS · hardcode VN · mock khi Live có · write methods · findings-without-session.

## 6. Open / handoff

| id | Owner |
|----|-------|
| GAP-PH-DOMAIN-MAP | SA — thêm DOMAIN-MAP row slug · Patrol findings + reviewed-journal-lines · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | Design/Dev — alias std ↔ product |
| GAP-PH-SESSION-ID | Design/Dev — picker đợt trước list findings · **cấm** invent without-session |
| NOTE-SCOPE | closed PO — `edit_page` Mobile (bác packet `new_page`/Asset) |
| NOTE-PEER-ROAD | Leave — không wire |
| NOTE-OLD-ROUTE | Leave — không mở bare từ hub |
| NOTE-WRITE | Leave — không POST/PUT/DELETE P1 |

| Role | Cần từ PO |
|------|-----------|
| Design | zones PH-* · phone 430 · hub→picker→list(+journal)·detail · prototype + reviewUrl · alias |
| SA | DOMAIN-MAP Patrol · BFF findings + journal + sessions picker · P1 RO only |
| TL/Dev | wire `PatrolActivityPage` `to` · list(+detail) · session picker · auth next · Live GET |
| QA | AC-G* · e2e queued |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-14T09:20:00.000Z` · `changeScope=edit_page` · `packKind=list`
