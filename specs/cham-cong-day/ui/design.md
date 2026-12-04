# Design — cham-cong-day (mobile · Chi tiết ngày công)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_accef34f`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `cham-cong-day` |
| Title | [Mobile] Chi tiết ngày công |
| Role | `design` |
| thisAction | Day detail only · summary + log list · **không** gộp hub POST / report / supervise |
| parent | hub `cham-cong` · tap 7-day row · `dayKey` + `dayTitle` |
| kit_missing_confirm | **N/A** — reuse map detail kit dual (`LinmTopBar` · Text · `LinmBadge` · `LinmListRow` · `LinmSectionLabel` · `LinmEmptyChrome` · `LinmToast`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html#sc-attendance-day` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html#sc-attendance-day` |
| reviewUrl empty | `?empty=1` · offline `?offline=1` · one-log `?one=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer EN `attendance-day` · zone `#sc-attendance-day` · `DES-MOB-ATT-DAY` |
| formPattern | summary + log list · filter=none · export=none · RO |
| analyHash | `sha256:cham-cong-day-control-20261120` |
| realDataHash | `sha256:cham-cong-day-real-20261120` |
| updatedAt | `2026-11-20T02:20:00.000Z` |
| taskId | `task_accef34f` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | peer `docs/context/features/attendance-day.md` · `cham-cong-day.md` **MISSING** (alias VN) |
| DEM | **N/A** · cite peer `#sc-attendance-day` / `DES-MOB-ATT-DAY` · entry hub day row |
| CH | `_data-analy/cham-cong-day-control-hint.md` · contentHash `sha256:cham-cong-day-control-20261120` |
| RD | `_data-analy/cham-cong-day-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-NAV/DATA/LOG/PACK · `handoff/po-compact.md` |
| MAP | `docs/html-to-native-map.md` · DES-MOB-ATT-DAY + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer | `specs/attendance-day/ui/prototype/{ios,android}/index.html` (cite · **cấm** re-scan demo) |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.*.  
**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML / crawl CTX (`GAP-DES-DEMO-RESCAN-01`).

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-CCD-NAV-01 | EN `attendance-day` · VN slug queue | Dual `/cham-cong/day/:key` · BY-URL list · same BFF |
| GAP-MOB-CCD-SCR-01 | Peer `#sc-attendance-day` · DES-MOB-ATT-DAY | Design pack dual VN + reviewUrl |
| GAP-MOB-CCD-API-01 | GET `patrol/attendance-logs` DONE | Reuse · client `dayKey` · Step 4b N/A · **cấm invent** |
| GAP-MOB-CCD-EMPTY-01 | Legacy demo SSOT | Live-only Nghỉ · fail empty+toast · **cấm** demoDays |
| GAP-MOB-CCD-PACK-01 | Peer pack `sheet` · BY-URL **list** | **list** chốt (PO) · full screen · **không** bottom-sheet |
| GAP-MOB-CCD-LOG-01 | Peer toast P1 on log | push `cham-cong-log` · **cấm** start sibling task |

## 1. Pattern

| Surface | Full screen push `#sc-attendance-day` · shell tab `field` (Tuần đường) · packKind=`list` · **filter: none** · **export: none** |
| Action | GET list + client filter `dayKey` · bind hero/summary/logs · empty Nghỉ · fail toast · tap log → sibling |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET patrol/attendance-logs` + client filter · **cấm** invent `api/v1/attendance-day` / `cham-cong-day` |
| Entry | hub `cham-cong` 7-day row · pass `dayKey` + `dayTitle` |
| Out | hub hero/POST · segment trên detail · report · supervise GetById · Excel · ERP.* · mfeStdUrl · demoDays · Face/NFC · embed map |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA / hành vi |
|----------|--------|---------------|
| `DES-MOB-ATT-DAY` `#sc-attendance-day` | Chi tiết ngày công | hero · badge · summary · section logs · empty |
| `navBack` | Chấm công | pop hub `cham-cong` |
| `dayHero` / `dayBadge` | dayTitle · Đủ công/Nghỉ/… | Text ≥24/28 + `LinmBadge` |
| `rowRange` / `rowRoute` / `rowCount` | Khoảng giờ · Tuyến · Số lần | `LinmListRow` summary |
| `sectionLogs` / `logRows` | Các lần chấm | tap → `cham-cong-log` |
| `emptyDay` | Không có lần chấm… | `LinmEmptyChrome` · badge Nghỉ |
| `toastErr` | lỗi mạng | `LinmToast` · **cấm** fake ok |
| `DES-MOB-TABBAR` | Tab 5 | shell · selected **Tuần đường** · **cấm** invent |

### IA lock

```
(auth) → Tab Tuần đường → #sc-patrol-home → segment Chấm công → /cham-cong
  → tap day row → push /cham-cong/day/:key · #sc-attendance-day DES-MOB-ATT-DAY  ← this pack
  Back → pop cham-cong / #sc-attendance
  Appear → GET patrol/attendance-logs · filter dayKey · bind summary + log rows
  Missing dayKey → toast · pop hub
  Empty count=0 → badge Nghỉ · EmptyChrome · hide sectionLogs · **cấm** demoDays
  GET fail → empty + toast · screen mở · **cấm** fake 200 / demo T7/CN
  Tap log row → push /cham-cong/log/:id · live Guid Id · **cấm** toast-only · **cấm** fake UUID · **cấm** supervise
  không child form / sheet / segment trên detail
```

**Cấm** typed CRUD · invent path · ERP.* · Excel · Face/NFC · gộp `#sc-supervise*` · hub hero POST · mfeStdUrl · WebView-as-app · bottom-sheet chrome · re-scan demo.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| navBack | Chấm công | `LinmTopBar` leading | iOS text+chevron · Android icon-only · pop hub |
| title | Chi tiết ngày công | `LinmTopBar` title | fixed SSOT |
| dayHero | T7 09/08 | Text display ≥24/28 | nav `dayTitle` · iOS 28 · Android 24 |
| dayBadge | Đủ công / Nghỉ / Đã chấm / Lệch zone | `LinmBadge` | derived count / InZone |
| rowRange | Khoảng giờ | `LinmListRow` | min/max CheckInAt · 0 → «—» |
| rowRoute | Tuyến · ca | `LinmListRow` | first log Route · missing → «—» |
| rowCount | Số lần chấm | `LinmListRow` | `{n} lần chấm` |
| sectionLogs | Các lần chấm | `LinmSectionLabel` | hide khi empty |
| logRows | HH:mm · sub · badge | `LinmListRow` | tap → cham-cong-log |
| emptyDay | Không có lần chấm trong ngày | `LinmEmptyChrome` | Nghỉ |
| toastErr | (lỗi) | `LinmToast` | GET fail |

### Badge map (khớp hub)

| Condition | badge |
|-----------|-------|
| 0 logs | Nghỉ · idle |
| 1 log | Đã chấm · ok |
| ≥2 logs | Đủ công · ok |
| any `InZone=false` | Lệch zone · warn (optional P1) |

### Live-only bind

| Case | Behavior |
|------|----------|
| GET OK · logs | Bind §B · badge/range/route/count/logs |
| GET OK · empty | EmptyChrome + Nghỉ · **cấm** demoDays |
| GET fail | empty + toast · screen mở · **cấm** fake 200 |
| Route/Status missing | «—» · **cấm** invent QL.1 / Đúng tuyến |

Toast → `LinmToast`. **Cấm** raw `NavigationBar` / M3 bar / `UIAlert` / `AlertDialog` / `window.alert`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · tab selected |
| Deep | `#086A9A` | header deep |
| Success | `#3CB448` / `#34C759` | badge ok |
| Warn | `#FCB43C` | Lệch zone |
| Idle | `#8E8E93` / `#79747E` | Nghỉ |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` | nền Material |

**Cấm** skin đỏ CCCD · **cấm** M3 tím indicator.

## 5. Typography

| Role | Size | Note |
|------|------|------|
| tab / caption / label / section | **13** | `GAP-TYP-01` |
| dayHero | **≥24 / 28** | iOS 28 · Android 24 |
| row value / log title | **≥16** | |

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e / build ở role này
- Invent tab 6 / segment trên detail / hub hero POST / report / supervise GetById
- Invent `AttendanceDayController` / `api/v1/attendance-day` / `cham-cong-day` path
- Fake GET 200 · demoDays · POST/PUT/DELETE trên slug này
- Embed map P1 · Excel / toolbar export
- `UIAlert` / `AlertDialog` / `window.alert`
- Watermark Gói / device label / «Có mạng»
- Start siblings · re-scan demo (`GAP-DES-DEMO-RESCAN-01`)
- Step 4b / migration / e2e ở role design

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET patrol/attendance-logs` + client filter · Step 4b **N/A** |
| Real-data | `_data-analy/cham-cong-day-real-data.md` §A+§B |
| Open Q | none · packKind **list** chốt |
| Chain | roleOnly=design · **không** chain SA (`GAP-PKT-ROLE-01`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** role này |
| design_confirm | **approve** (autoApprove=ON) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:20:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-control-20261120 |
| realDataHash | sha256:cham-cong-day-real-20261120 |
| taskId | `task_accef34f` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
