# Real-data bind — cuc-nghiem-thu (mobile · Hub nghiệm thu Cục)

| | |
|---|---|
| feature | `cuc-nghiem-thu` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_20123560` |
| at | `2026-11-19T04:58:32.000Z` |
| bffAlign | khớp `cuc-nghiem-thu-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + tiles) | `AcceptHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhAccept `paths.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-nghiem-thu.md` | n/a — luôn có title + 2 tiles khi signed-in | n/a — không GET |
| `derived` (auth gate) | `ActivityScreen` `guestLoginTo` → else Navigate login `next=` | — | login fail → `dang-nhap` |
| `api` (sibling only) | tileAccept → list GET `patrol/nghiem-thu` | — | — |

**Cấm** invent hub/summary/tile/PhPay API · in-app `demoItems` làm SSOT · invent `to` cho tile pay.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Nghiệm thu, thanh toán | Text | LOOKUP `acceptTitle` | **—** | — | yes | gap (native chưa ship) |
| tileAccept | Nghiệm thu | HubTile / NavLink | LOOKUP `acceptList` | **—** (nav) | — | yes | gap |
| tileAcceptSub | Quản lý hồ sơ, biên bản, kết quả nghiệm thu công tác bảo trì | Text | LOOKUP `acceptListSub` | **—** | — | yes | gap |
| tilePay | Thanh toán | HubTile placeholder | LOOKUP `acceptPay` | **—** | — | yes | gap |
| tilePaySub | Quản lý hồ sơ, khối lượng, giá trị và tình hình thanh toán hợp đồng bảo trì | Text | LOOKUP `acceptPaySub` | **—** | — | yes | gap |
| tilePayPending | Chưa có màn hình. | Text | LOOKUP `placeholder` | **—** | — | yes | gap |

**Không** hàng list/count API — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-activity')` | file cite trên | Dropdown cứng copy lệch web |

## §D — Map / vẽ

`map: none` — không GIS / overlay trên slug này.

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + title + 1 live tile + 1 placeholder pay» |
| Design | control-map khớp §B · dual · RowList · pending caption parity |
| SA | **không** migration hub · giữ api none · sibling list giữ `patrol/nghiem-thu` · **cấm** invent PhPay BE |
| Dev | **không** mock invent `to` pay · bind LOOKUP + nav accept · auth gate |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/nghiem-thu…` |
| Sibling list chưa native | tileAccept vẫn route đúng slug · blocker theo feature đó |
| Tap pay | không nav · giữ «Chưa có màn hình.» |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/nghiem-thu` | api none · URL-MAP |
| Invent `to` / PhPay list trên hub | parity web · pay placeholder |
| Bind GET `patrol/nghiem-thu` trên hub | sibling list owners |
| Gộp list/detail / field CRUD vào slug | 1 action = 1 feature |
| ERP.* · mfeStdUrl | DOMAIN-MAP RMMS only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:58:32.000Z |
| contentHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |
| versionGate | ok |
| taskId | `task_20123560` |
| status | done |
