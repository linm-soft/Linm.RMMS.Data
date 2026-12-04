# Design — tuan-duong (mobile hub · Tuần đường)

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| title | [Design] [Mobile] Tuần đường |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_ac1dc6bf`) |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse hub kit dual (cite `patrol-home`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html#sc-tuan-duong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html#sc-tuan-duong` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `patrol-home` — **cite only · cấm overwrite** |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T03:45:00.000Z` |
| taskId | `task_ac1dc6bf` |

## § Delta (new_page · BY-URL hub)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/tuan-duong` · alias `/field/tuan-duong` · zone `#sc-tuan-duong` (web `sc-patrol-home`) |
| HERO | Live DTO only · trống → `—` · **cấm** sample QL.1 / Nguyễn Văn A |
| OPEN | empty → CTA **Mở ca** → sibling `tuan-duong-mo-ca` · start-options rows → POST `patrol/sessions` |
| PIN / CHECK-IN / MAP | GPS handoff / siblings · **không** block hub load |
| KPI / TODAY / QUICK | live derived · tap today → `tuan-duong-detail` |
| STAFF | Search+List audience=staff · **ẩn** ordinaryPatrol |
| SEGMENT | idx0 this · idx1 → `cham-cong` |
| NAV | Lưu trữ → `luu-tru` · badge offlineCount (ẩn 0) |
| OUT | typed CRUD · FilterBar/export · PUT kết-ca trên hub · invent TuanDuongController · ERP.* · mfeStdUrl · gộp Activity |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (hub · FormMode=none) |
| Hub zones | nav · title · seg · heroActive/empty · startOptions · pin · kpi · today · quick · staff · tab |
| SSOT | control-hint · real-data §A+§B · PO compact |
| **reviewUrl** | iOS + Android file:// … `#sc-tuan-duong` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Nav] Lưu trữ (badge offline) · (optional notify)
[Title] Tuần đường
[Seg] idx0 Tuần đường · idx1 Chấm công → cham-cong
[Hero active] signal 4 mức · route · person · checkFmt · cover · map/check-in
[Hero empty] «Chưa có ca» · — · CTA Mở ca → tuan-duong-mo-ca
[Start options] ListRow routeCode → POST begin-shift
[Pin] Ghim vị trí hiện tại → diem-tuan + lat/lng
[KPI] Đã ghi · Còn lại · Độ phủ (empty → —)
[Today] sessions+check-ins · tap → detail · loadMore
[Quick] roleCaps rows → siblings
[Staff] !ordinary · search debounce 300ms · pager
[Toast] loadFail / startFail / checkInFail · cấm alert
```

## 1. Pattern

| | |
|--|--|
| Surface | Tab field hub · **không** Modal/Sheet CRUD |
| FormMode | none · formPattern **N/A** |
| Action this slug | GET sessions + check-ins + start-options · POST begin-shift · nav siblings · toast |
| Frame | iOS 390×844 · Android 412×915 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-TD-HUB` `#sc-tuan-duong` | Tuần đường | Nav · title · seg · hero* · start · pin · KPI · hôm nay · quick · staff · tab | POST / siblings |
| `DES-MOB-TD-ACTIVE` | Hero ca | live bind + signal | map / check-in |
| `DES-MOB-TD-EMPTY` | Hero empty | CTA Mở ca | → `tuan-duong-mo-ca` |
| `DES-MOB-TD-START` | Bắt đầu ca | start-options rows | POST sessions |
| `DES-MOB-TD-PIN` | Pin | Primary | GPS → diem-tuan |
| `DES-MOB-TD-KPI` | KPI 3 | derived | — |
| `DES-MOB-TD-TODAY` | Hôm nay | List expand | → detail |
| `DES-MOB-TD-QUICK` | Thao tác nhanh | ListRow × n | siblings |
| `DES-MOB-TD-STAFF` | Ca nhân sự | Search+List | !ordinary |
| `DES-MOB-TABBAR` | Tab 5 | shell | — |

### IA lock

```
#sc-tuan-duong
  → no active: hero-empty + btnOpenSession → tuan-duong-mo-ca
  → startOptions.* → POST patrol/sessions → toast · reload / detail
  → has active: hero-active live · map / check-in · ẩn/đổi mở ca
  → pin → GPS handoff diem-tuan (session|draft)
  → today row → tuan-duong-detail
  → segAttendance → cham-cong
  → navSync / quick Lưu trữ → luu-tru
  → staff ẩn ordinary · cấm sheet CRUD · cấm FilterBar
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| pageTitle | Tuần đường | LargeTitle | * | `LinmLargeTitle` | LOOKUP |
| navSync | Lưu trữ | IconButton | * | `LinmTopBar` | → `luu-tru` · badge |
| segPatrol | Tuần đường | Segment | * | `LinmSegment` idx **0** | owner |
| segAttendance | Chấm công | Segment | * | `LinmSegment` idx **1** | → `cham-cong` |
| heroActive | Ca đang chạy | LinmHeroCard | * | live only | empty → `—` |
| heroSignal | Tín hiệu | SignalQuality | * | `LinmNetSignalMark` | Tốt/TB/Yếu/Mất mạng |
| heroEmpty / btnOpenSession | Mở ca | LinmPrimaryButton | * | → mo-ca | id `btn-open-session` |
| startOptions.* | Bắt đầu ca | ListRow | * | POST body routeCode | **cấm** invent QL.1 |
| btnPinHere | Ghim vị trí hiện tại | PrimaryButton | * | GPS | không block load |
| btnCheckIn / btnContinueMap | Ghi điểm / Bản đồ | HeroAction | * | siblings | ẩn khi empty |
| kpiStrip | KPI 3 | LinmKpiStrip | * | derived / — | |
| today.* | Hôm nay | LinmListRow | * | GET · → detail | |
| quick.* | Thao tác nhanh | LinmListRow | * | roleCaps | |
| staff.* | Ca nhân sự | Search+List | | staff | ẩn ordinary |
| toast.* | load/start/checkIn | LinmToast | * | | **cấm** alert |

## 4. SF ↔ Material (cite peer)

| Motif `#i-*` | iOS / Android kit |
|--------------|-------------------|
| `#i-sync` · `#i-bell` · `#i-map` · `#i-plus` · `#i-mappin` · `#i-walk` · `#i-check` · `#i-camera` · `#i-video` · `#i-list` · `#i-search` | cùng `d=` dual · cite `patrol-home` |

## 5. Brand tokens

primary `#0C84C0` · success `#34C759`/`#3CB448` · warn `#FF9500`/`#FCB43C` · surface iOS `#F2F2F7` · Android `#FFFBFE` · card `#FFFFFF` · hero gradient `#086A9A`→`#0C84C0`→`#2A9AD4`.

## 6. Behaviors

| Case | UI |
|------|-----|
| Appear | GET sessions self + check-ins + start-options · **cấm** demo fallback |
| menuMode `tuan-kiem` | replace → `/tuan-kiem` |
| No active | hero empty + Mở ca · start-options visible |
| Has active | hero live · KPI · check-in/map · ẩn/đổi mở ca |
| begin-shift | POST §B body · toast success · reload/detail · 409 → toast reuse |
| Pin | GPS → diem-tuan + lat/lng · **không** block hub |
| Today row | → `tuan-duong-detail` |
| Staff (QL) | GET audience=staff · pager · search 300ms |
| Ordinary | **ẩn** staff block |
| Offline / load fail | toast · empty/`—` · hub vẫn mở · **cấm** demo bind |

## 7. BFF (Design lock)

| Method | Path | Wire |
|--------|------|------|
| GET | `patrol/sessions` | self · staff |
| GET | `patrol/check-ins` | today |
| GET | `patrol/sessions/start-options` | start list |
| POST | `patrol/sessions` | begin-shift §B |

Step 4b **N/A**. **Cấm** invent `TuanDuongController` · ERP.* · PUT kết-ca trên hub.

## 8. Cấm

- Re-scan demo (GAP-DES-DEMO-RESCAN-01) · overwrite `patrol-home`
- WebView / mfeStdUrl / yarn start:std / e2e ở Design
- Native alert · «Có mạng» · FilterBar/export · typed CRUD
- Gộp Activity `cuc/hoat-dong` · invent hub API
- Board thiếu prefix `ios/` · `android/`

## 9. Handoff → SA

| Field | Value |
|-------|-------|
| Next | `/agent-sa-mobile` |
| BFF | GET sessions/check-ins/start-options · POST begin-shift · Step 4b N/A |
| Gaps → Dev | GAP-MOB-TD-HUB-01..05 |
| Chain | roleOnly=`design` · **không** start SA cùng task |
| design_confirm | **approve** (autoApprove) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| analyHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| hashSkip | yes |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
