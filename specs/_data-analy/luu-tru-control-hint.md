# Data-analy — luu-tru (controlHint · mobile Lưu trữ `/luu-tru`)

| | |
|---|---|
| feature | `luu-tru` |
| title | [Mobile] Lưu trữ · Dữ liệu lưu trữ |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_a94bf7d8` |
| demo | **N/A** |
| ctx | `docs/context/features/luu-tru.md` · peer `patrol-offline.md` · `web-rmms-offline.md` · BY-URL `/luu-tru` → `OfflineQueuePage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsOffline/OfflineQueuePage.tsx` |
| generatedAt | `2026-11-19T11:51:23.000Z` |

**Cấm:** invent `GET …/queue` · typed CRUD · ERP.* · mfeStdUrl · WebView · clear-all mù · overwrite peer `patrol-offline` / `web-rmms-offline` owner artifacts.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`luu-tru-bff-endpoints.md`](luu-tru-bff-endpoints.md) | 6 BFF |
| [`luu-tru-action-tree.md`](luu-tru-action-tree.md) | 7 tree |
| [`luu-tru-real-data.md`](luu-tru-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + OfflineQueuePage + peer) | Surface |
|----|---------|----------------------------------------|---------|
| GAP-MOB-LT-NAV-01 | slug specs draft | Native route `/luu-tru` · same offline chrome | screen |
| GAP-MOB-LT-DATA-01 | local store + peer APIs | list local · replay check-ins · opt offline-batch | BFF |
| GAP-MOB-LT-PEER-01 | peer `patrol-offline` / web done | **reuse** APIs/chrome · **không** fork DTO | share |
| GAP-MOB-LT-CRUD-01 | — | **cấm** typed CRUD new_page · **cấm** invent GET | pack |
| GAP-MOB-LT-EXPORT-01 | — | toolbar = Đồng bộ only · **không** Export | list |

**OUT:** FilterBar Kind B · grid export · invent path · ERP · Me tabs trong pack.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a | list only |
| GPS | n/a (list) | lat/lng từ enqueue · **cấm** geolocation mới lúc sync |
| Camera | n/a | photoLocalIds từ sibling |
| Offline | **yes** owner | local queue · replay when online |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Patrol + Integration |

## § Tab index

`tabs: none` trên surface list · segment local filter. Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo peer `#sc-patrol-offline` / web `OfflineQueuePage` / `/luu-tru`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Trang Chủ + chevron | icon back | LT-01 |
| Title | Dữ liệu lưu trữ | **same** | `offline.title` |
| Trailing | Đồng bộ | **same** | replay · LT-SYNC |
| Seg | Điểm tuần mất sóng · Sự cố mất sóng | **same** | local kind |
| Banner | Có mạng / Tín hiệu yếu + pending | **same** | |
| Card | title · location · Chờ gửi | **same** | |
| Empty | Không có dữ liệu chờ gửi | **same** | |

## controlHint — LT-* (`packKind=list`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | Trang Chủ | BackButton | 13/16 | TopBar leading | pop home/me |
| title | Dữ liệu lưu trữ | NavTitle | 17 | TopBar | fixed |
| syncBtn | Đồng bộ | TextButton | 13 | TopBar trailing | replay · disable syncing/guest |
| syncingLbl | Đang đồng bộ… | Text | 13 | TopBar trailing | busy |
| segCheckIn | Điểm tuần mất sóng | Segment | 13 | Segment | filter checkIn |
| segIncident | Sự cố mất sóng | Segment | 13 | Segment | filter incident · P1 keep |
| offlineBanner | (banner copy) | Banner | 13 | Banner | online/weak + pending |
| cardTitle | (điểm / sự cố) | Text | 16 | Card | local |
| cardLocation | (QL · km) | Text | 13 | Card | MapPin |
| cardContent | (optional) | Text | 13 | Card | |
| cardTime | (timestamp) | Text | 13 | Card | |
| cardStatus | Chờ gửi | Badge | 12 | Badge warn | pending |
| emptyTitle | Không có dữ liệu chờ gửi | EmptyChrome | 16 | Empty | |
| emptyHint | Bản ghi chưa gửi… | Text | 13 | Empty | checkIn only |
| guestGate | Đăng nhập để đồng bộ… | Empty + CTA | 16 | Empty | → login/home |
| toastOk | Đã đồng bộ {n} bản ghi | Toast | 13–16 | Toast | okCount |
| toastPartial | Đồng bộ {ok} OK · {fail} lỗi | Toast | 13–16 | Toast | keep fail |
| toastFail | Đồng bộ thất bại — giữ hàng đợi | Toast | 13–16 | Toast | |
| toastOffline | Không có mạng — giữ hàng đợi | Toast | 13–16 | Toast | **cấm** clear |
| toastEmpty | Không có bản ghi để đồng bộ | Toast | 13–16 | Toast | |
| toastIncOnly | Sự cố chờ gửi… không xóa | Toast | 13–16 | Toast | P1 |

### Hidden replay payload (local · không control UI)

| Field | Required | Notes |
|-------|----------|-------|
| sessionId | * checkIn | POST path |
| planPointLabel · route · lat · lng · accuracyM · distanceToPlanM · matchOk | * | body |
| content · photoLocalIds | | optional |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| homeTile | Lưu trữ | HubTile | → `luu-tru` |
| meOffline | Hàng đợi mất sóng | ListRow | → `luu-tru` · badge pending |
| patrolQuick | Lưu trữ | QuickAction | → `luu-tru` |

## List pack toolbar / export (HARD)

| Rule | Apply `luu-tru` |
|------|-----------------|
| Trailing | **Đồng bộ** only |
| Export | **không** — GAP-MOB-LT-EXPORT-01 |
| FilterBar / grid | **N/A** phone list · **cấm** Kind B |

## UNCLEAR

**none** trên path local store + live `POST patrol/sessions/{id}/check-ins` + optional offline-batch. Open Q = incident P2 body đủ khi nào — PO/SA · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/luu-tru` mở = local list · seg · banner · sync replay 2xx-only clear · dual chrome |
| Gaps | PEER/SYNC/PAYLOAD/CRUD/EXPORT · CTX written |
| OUT | invent GET · CRUD · ERP · mfeStdUrl · WebView · Export · overwrite peer |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:51:23.000Z |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| ctxHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| demoHash | n/a |
