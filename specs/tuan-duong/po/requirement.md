# PO — Requirement — tuan-duong (mobile hub)

| | |
|--|--|
| Feature | `tuan-duong` |
| Title | Tuần đường (hub) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native greenfield · web `PatrolHubPage` SSOT) |
| lane | mobile · iOS + Android · BFF `Linm.RMMS.Mobile.Bff` · BE `Linm.RMMS.WebService` |
| route | `/tuan-duong` · alias `/field/tuan-duong` |
| demo | **N/A** |
| peer | `patrol-home` — **cite only · cấm overwrite** |
| taskId | `task_204f1345` |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| status | **done** |
| at | `2026-11-20T03:40:00.000Z` |

**Cấm:** invent `api/v1/tuan-duong` · ERP.* · mfeStdUrl · typed CRUD / FilterBar / export trên hub · gộp Activity `cuc/hoat-dong` · overwrite `patrol-home` · mock hero / sample QL.1 · PUT kết-ca trên hub · re-scan demo.

---

## 1. Goal

Native dual (iOS + Android) ship **hub Tuần đường** parity web `PatrolHubPage`: live sessions / check-ins / start-options, hero+KPI+Hôm nay+quick, POST begin-shift in-hub, CTA/nav → BY-URL siblings. Shell field tab = `shared_kit` (không enqueue).

## 2. DoD (PO)

1. Hub mở với **data thật** GET `patrol/sessions` + `patrol/check-ins` + `patrol/sessions/start-options` — **cấm** in-app mock SSOT (`GAP-MOB-REAL-02`).
2. Empty → `—` / empty states · load fail → Toast · hub vẫn mở.
3. Active session → hero live + KPI derived · CTA bản đồ / ghi điểm; no active → hero empty + mở ca / start-options.
4. POST begin-shift body khớp real-data §B · success → toast + nav detail · 409 → toast reuse + reload.
5. Ordinary patrol **ẩn** staff block; QL thấy staff search+list (audience=staff).
6. 1 action = 1 feature (action-tree) · siblings `pending_confirm` — **không** gộp sheet trên hub.
7. Device AC PASS (iOS 6.9" + Android emulator criteria dưới) · Design nhận zone ids + kit map.
8. **changeScope=`new_page`** · Step 4b / migration **N/A** ở role này.

## 3. Screens / zones (ids only)

| Screen | Zone ids | Note |
|--------|----------|------|
| Hub `/tuan-duong` | `#sc-tuan-duong` · web `sc-patrol-home` | this feature |
| Hero | `patrol-hero-loading` · `patrol-hero-empty` · `patrol-hero-active` · signal / route / person / checkFmt / coverFmt | live DTO |
| KPI | `patrol-kpi` | 3 KPI derived |
| Today | `patrol-today*` · groups · more | expand + pager |
| Quick | `patrol-quick` | roleCaps filter |
| Staff | `patrol-staff*` | !ordinary |
| Segment | `patrol-segment` idx0 this · idx1 → `cham-cong` | |
| Nav | sync → `luu-tru` · offline badge | |

**reviewUrl** = Design next · **peerStdUrl** = — (native · cấm mfeStdUrl).

## 4. Action tree (1 action = 1 feature)

SSOT: `_data-analy/tuan-duong-action-tree.md` · **this turn owner = hub only**.

```
tuan-duong (hub · this)
├── tuan-duong-mo-ca
├── start-options begin-shift (in-hub POST · không enqueue slug)
├── tuan-duong-diem-tuan
├── tuan-duong-session-diem-tuan
├── tuan-duong-detail
├── tuan-duong-lich-su
├── tuan-duong-ket-ca (từ detail · không trên hub)
├── cham-cong · ban-do-tuan · phan-anh · camera-tuan · giam-sat · luu-tru
└── tuan-kiem (menuMode redirect)
```

| feature | action | enqueue |
|---------|--------|---------|
| `tuan-duong` | Field hub | **this** |
| siblings trên | mo-ca / diem-tuan / session-diem-tuan / detail / lich-su / ket-ca / cham-cong / ban-do-tuan / phan-anh / camera-tuan / giam-sat / luu-tru / tuan-kiem | **pending_confirm** |

Chrome không enqueue: shell-tabs · segment idx0 · section labels · signal/badge.

## 5. Inventory → AC (controlHint)

| id | VN | controlHint | AC |
|----|----|-------------|----|
| pageTitle | Tuần đường | LargeTitle | LOOKUP · Hiển thị |
| navSync | Lưu trữ | IconButton | → luu-tru · badge offlineCount (ẩn khi 0) |
| segPatrol / segAttendance | Segment | Segment | idx0 stay · idx1 → cham-cong |
| hero.* | Ca / empty | Hero+Progress+Signal | live · empty CTA mở ca · **cấm** sample |
| startOptions.* | Bắt đầu ca | ListRow | GET options · POST sessions |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere | Ghim vị trí | PrimaryButton | GPS → diem-tuan + lat/lng |
| btnCheckIn | Ghi điểm tuần | Button | → session-diem-tuan khi live |
| btnContinueMap | Bản đồ ca | Button | → ban-do-tuan khi live |
| kpi.* | 3 KPI | KpiStrip | checked / remaining / coverage |
| today.* | Hôm nay | List expand | tap → detail · loadMore |
| quick.* | Thao tác nhanh | ListRow | roleCaps · sibling routes |
| staff.* | Ca nhân sự | Search+List | debounce 300ms · ẩn ordinary |
| toast.* | load/start/checkIn | Toast | **cấm** alert |

## 6. Real-data bind (DoD copy)

| uiField | API |
|---------|-----|
| hero / kpi / today | GET `patrol/sessions` + `patrol/check-ins` · derived |
| startOptions | GET `patrol/sessions/start-options` · POST `patrol/sessions` |
| staffItems | GET sessions `audience=staff` |
| offlineBadge / signal | local queue · OS net |
| CTA open/pin/check/map/quick/segment | navigate siblings · **không** invent hub ctrl |

POST body mandatory: UserName · Route/RouteCode · PatrolType=`Tuần đường` · Status Đang tuần · PlannedDate today ICT · StartedAt now · CheckInCount/CoveragePercent=0 · OfflineQueued=false · Note optional.

Prefix: `mobile-bff/api/v1` · same paths web · **cấm ERP.***

## 7. Device AC

| Platform | Criteria |
|----------|----------|
| iOS | e2e-qa-mobile sim **6.9"** · LargeTitle + Segment + Hero + KPI + lists không clip · safe-area · Toast không che CTA |
| Android | e2e-qa-mobile **emulator** · parity zones · back = pop sibling không kill hub · Toast Material |
| Dual | Cùng §B bind · GPS pin không block hub load · offline badge · menuMode `tuan-kiem` → replace |
| E2E | **queued** `/agent-qa*` — role PO **cấm** chạy e2e / start:std |

## 8. Tech factors (PO → Design/Dev)

| Factor | Hub |
|--------|-----|
| GPS | yes (pin/start optional) · không block load |
| camera / map / biometric / push | no trên hub (siblings) |
| offline | hub mở · badge · fail GET → toast |
| session mutate | POST begin-shift only · PUT ket-ca = sibling |

## 9. Gaps tracked (analy)

| ID | PO stance |
|----|-----------|
| GAP-MOB-TD-HUB-01..05 | Must-fix native hub RO / BFF patrol / sibling nav / no CRUD / live DTO |
| GAP-MOB-ACT-07 | **OUT** FilterBar/export/typed CRUD trên hub |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock |

## 10. OUT of scope (this feature)

- Sibling screens (mo-ca, diem-tuan, detail, ket-ca, …) — enqueue riêng
- Activity lists `cuc-tuan-tuan-duong` / `hoat-dong-tuan-tuan-duong`
- Invent TuanDuongController / ERP.* / mfeStdUrl
- Step 4b migration / yarn build / e2e tại PO

## 11. Handoff Design

| Need | Value |
|------|-------|
| zones | `sc-patrol-home` / `patrol-*` · `#sc-tuan-duong` |
| kit | LinmLargeTitle · LinmSegment · LinmHeroCard · LinmProgress · LinmKpiStrip · LinmListRow · LinmPrimaryButton · LinmNetSignalMark · LinmToast · LinmTabBar shared_kit |
| dual | iOS + Android prototype paths per STATUS |
| signal | Tốt / Trung bình / Yếu / Mất mạng |
| peer | cite `patrol-home` parity · **cấm** overwrite |
| full | control-hint + real-data + action-tree abs paths dưới |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:40:00.000Z |
| versionGate | ok |
| analyContentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
