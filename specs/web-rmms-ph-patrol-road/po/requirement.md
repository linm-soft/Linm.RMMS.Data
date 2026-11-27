# PO — requirement — web-rmms-ph-patrol-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-road` |
| title | Tuần đường — hub wire + Live list RO |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| writtenAt | `2026-11-14T08:36:27.538Z` |
| taskId | `task_a5809029` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** write P1 |
| phoneFrame | `max-width: 430px` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-patrol-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| productRoute | `/cuc/tuan/tuan-duong` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/sessions` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| prior | data_analy **confirmed** · compact + control-hint + real-data §A+§B |
| autoApprove | ON → Design gate auto-confirm khi DoR PASS |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e/start:std ở PO |

> PO **chốt** DoD nghiệp vụ + AC. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP.  
> **Cấm** re-scan demo / crawl CTX · hash skip analy · **cấm** invent PhPatrolRoad* · **cấm** POST/PUT/DELETE P1 · **cấm** hardcode VN mới · nhãn `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC `patrolRoad`+`patrolRoadSub`.

## 1. Mục tiêu (DoD)

1. **Một nút** trên hub `/cuc/tuan` hàng `road` (`patrolRoad` / `patrolRoadSub`): giữ nhãn + dòng phụ tờ · **bỏ** `placeholder` / «Chưa có màn hình.» · Nav → product list `/cuc/tuan/tuan-duong`.
2. Twin `/hoat-dong/tuan` + list `/hoat-dong/tuan/tuan-duong` **chỉ nếu** hàng đó có trên cùng page — cùng wire.
3. List Live **RO**: `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` (+ optional detail `{id}` RO).
4. Auth: chưa token → replace `/dang-nhap?next=<path>` · **giữ mở** `/cuc` + `/cuc/duong-day-nong`.
5. Phone frame ≤430 · empty/error toast + retry · **cấm** `window.alert` · **cấm** mock list khi BFF GET có.

## 2. Out of scope (Leave)

| Leave | Lý do |
|-------|-------|
| Nút `patrolInspect` / placeholder anh em | NOTE-PEER-INSPECT · task khác |
| bare `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh` `/tai-san/danh-sach` từ hub | NOTE-OLD-ROUTE · peer field |
| POST/PUT/DELETE · create/update/check-in | P1 RO only · real-data §E |
| Invent `PhPatrolRoad*` controller / domain | GAP-PH-DOMAIN-MAP · cite Patrol sessions |
| ERP.* · Web BFF client · Kind B filter bar · GPS bắt · Map | Mobile list · N/A / peer cite |
| Native iOS/Android · demo-json / mock SSOT | MFE Mobile web · demo N/A |
| Wire nút placeholder khác ngoài `patrolRoad` | 1 nút only |

## 3. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone | frame `max-width: 430px` |
| PH-HUB | `/cuc/tuan` | `PatrolActivityPage` · hàng `road` · LOOKUP `patrolRoad`+`patrolRoadSub` · Nav → list · **bỏ** pending copy |
| PH-TWIN | `/hoat-dong/tuan` · `/hoat-dong/tuan/tuan-duong` | cùng nút nếu hàng có |
| PH-01 | `/cuc/tuan/tuan-duong` | back → `/cuc/tuan` · title = copy `patrolRoad` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows `code` · `route`/`routeName` · `status` · `plannedDate` · `userDisplayName` · `patrolType=Tuần đường` · pager |
| PH-04 | empty/error | empty catalog copy · toast retry · **cấm** alert |
| PH-05 | row tap | → `/:id` optional |
| PH-10 | `/cuc/tuan/tuan-duong/:id` | PatrolSessionDto RO · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/tuan/tuan-duong` (hoặc path hiện tại) |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **không đổi** gate |

**Alias:** mfeStd `/web-rmms-ph-patrol-road` → product `/cuc/tuan/tuan-duong` (GAP-PH-ROUTE-ALIAS — Design/Dev mount).

## 4. Grid AC (packKind=list)

| AC id | Given | When | Then |
|-------|-------|------|------|
| AC-G01 | Hub `/cuc/tuan` có hàng `road` | User tap `patrolRoad` | Navigate `/cuc/tuan/tuan-duong` · **không** còn «Chưa có màn hình.» trên hàng đã wire |
| AC-G02 | Twin page có hàng tương đương | Tap cùng nhãn | Navigate `/hoat-dong/tuan/tuan-duong` |
| AC-G03 | Đã auth · mở list | Mount PH-01/03 | GET `…/patrol/sessions?patrolType=Tuần đường&page&pageSize` qua Mobile.Bff |
| AC-G04 | List có data | Render rows | Hiển thị code · route/routeName · status · plannedDate · (± userDisplayName) RO |
| AC-G05 | User nhập search | Submit/debounce | Reload GET với `search` |
| AC-G06 | API empty | Response empty | Empty state (catalog) · **không** mock rows |
| AC-G07 | API error / 503 | Fail GET | Toast + retry · **cấm** `window.alert` |
| AC-G08 | Chưa token · mở product/list | Enter route bảo vệ | Replace `/dang-nhap?next=<encoded path>` |
| AC-G09 | Khách vào `/cuc` hoặc hotline | Browse public | Vẫn mở · không force login |
| AC-G10 | Row tap (nếu detail on) | Tap row | Navigate `…/tuan-duong/:id` · GET detail RO |
| AC-G11 | Detail mở | Back | Về list · không mất filter/search hợp lệ |
| AC-G12 | Phone viewport | View any PH-* | Content trong frame ≤430 · **không** desktop Kind B filter bar |

**Filter bar:** N/A — phone single search · **cấm** LinErpListFilterBar / DES-GRID multi-field.

## 5. Bind / API (cite real-data §B)

| uiField | controlHint | Live |
|---------|-------------|------|
| hub.patrolRoad | Button/Nav | route `/cuc/tuan/tuan-duong` |
| list.search | Text/Search | `GET …/patrol/sessions?search` |
| list.patrolType | Query | `patrolType=Tuần đường` (AllowedPatrolTypes) |
| listRow fields | ListRow / Text RO | list item fields |
| pager | Pager | `page` / `pageSize` |
| detail.* | Text RO | `GET …/patrol/sessions/{id}` |
| auth.gate | Navigate | session · login `next=` |

**Live HARD:** `GET http://localhost:5202/mobile-bff/api/v1/patrol/sessions`  
**Cấm:** invent domain · ERP.* · fake GPS · hardcode VN · mock khi Live có · write methods.

## 6. Open / handoff

| id | Owner |
|----|-------|
| GAP-PH-DOMAIN-MAP | SA — thêm DOMAIN-MAP row slug · Patrol sessions · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | Design/Dev — alias std ↔ product |
| NOTE-SCOPE | closed PO — `edit_page` Mobile (bác packet `new_page`/Asset) |
| NOTE-PEER-INSPECT | Leave — không wire |
| NOTE-OLD-ROUTE | Leave — không mở bare từ hub |

| Role | Cần từ PO |
|------|-----------|
| Design | zones PH-* · phone 430 · hub→list · prototype + reviewUrl · alias |
| SA | DOMAIN-MAP Patrol · BFF sessions · P1 RO only |
| TL/Dev | wire `PatrolActivityPage` `to` · list(+detail) · auth next · Live GET |
| QA | AC-G* · e2e queued |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-14T08:36:27.538Z` · `changeScope=edit_page` · `packKind=list`
