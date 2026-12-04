# Design — cham-cong (mobile hub)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_3ad96f2b`  
> `/agent-design-mobile` · packKind=`hub` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `cham-cong` |
| Title | [Mobile] Chấm công |
| Role | `design` |
| thisAction | Hub Chấm công only · hero Chấm vào + 7-day · **không** gộp supervise / zone / Face-NFC |
| parent | Field / patrol segment **Chấm công** |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard` / `LinmHeroAction` · `LinmSectionLabel` · `LinmListRow` · `GpsDenyModal` · toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html` |
| reviewUrl deny | `?deny=1` · empty `?empty=1` · checked `?checked=1` · offline `?offline=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer EN `attendance` · zone `ATT-01` `#sc-attendance` · `DES-MOB-ATT` |
| formPattern | hero check-in GPS + 7-day list · Pattern B CTA |
| analyHash | `sha256:cham-cong-mobile-hub-20261119` |
| updatedAt | `2026-11-20T00:15:00.000Z` |
| taskId | `task_3ad96f2b` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | peer `docs/context/features/attendance.md` (+ `web-rmms-attendance.md`) · `cham-cong.md` MISSING (alias VN) |
| DEM | **N/A** · zone web `ATT-01` `/cham-cong` · native cite `#sc-attendance` / `DES-MOB-ATT` |
| CH | `_data-analy/cham-cong-control-hint.md` · contentHash `sha256:cham-cong-mobile-hub-20261119` |
| RD | `_data-analy/cham-cong-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-CC-01..15 · `handoff/po-compact.md` |
| MAP | `docs/html-to-native-map.md` · DES-MOB-ATT + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer | `specs/attendance/ui/prototype/{ios,android}/index.html` (cite) |

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-CC-NAV-01 | EN `attendance` hub · VN slug queue | Dual hub `/cham-cong` · BY-URL · same BFF |
| GAP-MOB-CC-SCR-01 | Web AttendanceHub · DES-MOB-ATT | Design pack dual + reviewUrl |
| GAP-MOB-CC-API-01 | GET+POST `patrol/attendance-logs` DONE | Reuse · Step 4b N/A · **cấm invent** |
| GAP-MOB-CC-EMPTY-01 | Legacy demoDays | Live-only `[]` / hero «—» |
| GAP-MOB-CC-CTA-01 | Pattern B | CTA luôn bật · `disabled` chỉ `saving` · GPS deny on-tap |

## 1. Pattern

| Surface | Hub ATT-01 · segment patrol · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle «Chấm công» · `LinmSegment` Tuần đường / Chấm công |
| Validate | Pattern B · GPS deny modal on-submit · API toast · **cấm** raw alert |
| Entry | Field/patrol segment idx **1** = owner · idx **0** pop patrol-home |
| Out | Face/NFC · supervise · zone admin · invent report/zones · Excel · ERP.* · mfeStdUrl · demoDays |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-ATT` `ATT-01` `#sc-attendance` | Chấm công hub | hero + 7-day |
| `segPatrol` | Tuần đường | pop parent |
| `segAtt` | Chấm công | owner |
| `hero` | status + GPS meta | HeroCard |
| `checkIn` | Chấm vào | POST + GPS · Pattern B |
| `report` | Báo cáo | push `cham-cong-report` |
| `section7d` | 7 ngày gần đây | SectionLabel |
| `dayRows` | day · time · badge | tap → `cham-cong-day` |
| `DES-MOB-GPS-DENY` `gpsDeny` | GpsDenyModal | Mở Cài đặt / Để sau · **không** POST |

### IA lock

```
Field/patrol → segment Chấm công (idx 1) → /cham-cong · ATT-01
  appear → GET patrol/attendance-logs · build 7-day · live-only
  ready → hero Chưa/Đã · meta GPS/ca · list rows
  Chấm vào → GPS → POST · success toast · refresh hero/list
    GPS deny → GpsDenyModal · no POST · cấm toast locDeny-only
    missing auth/network → Pattern B banner/toast on-tap · CTA vẫn bật
  Báo cáo → push /cham-cong/report (sibling pending_confirm)
  day row → push /cham-cong/day/:key (sibling)
  segment 0 → pop patrol-home
  GET empty → hero «—» · list []
  GET fail → toast · screen mở
```

**Cấm** typed CRUD · invent `/attendance/report|zones` · ERP.* · Excel · Face/NFC · gộp `#sc-supervise*` · demoDays SSOT · fake GPS · `disabled={!canCheckIn}` · mfeStdUrl · WebView-as-app.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| largeTitle | Chấm công | `LinmLargeTitle` | hub |
| segPatrol | Tuần đường | `LinmSegment` idx 0 | pop |
| segAtt | Chấm công | `LinmSegment` idx 1 | owner |
| heroEyebrow | Chấm công theo định vị | Text | static |
| heroTitle | Chưa chấm vào / Đã chấm vào | Text | GET today / POST |
| heroMeta | Vị trí · Ca · ngày | Text | GPS + auth · empty «—» |
| checkIn | Chấm vào | `LinmHeroAction` primary | Pattern B · saving disable |
| report | Báo cáo | `LinmHeroAction` ghost | → report sibling |
| section7d | 7 ngày gần đây | `LinmSectionLabel` | |
| days[].title | CN 10/08 | ListRow title | weekday + date |
| days[].sub | 07:05 – 16:40 / — | ListRow sub | min–max CheckInAt |
| days[].badge | Đủ công / Nghỉ / Lệch zone | Badge | green / gray / warn |
| emptyList | (empty) | EmptyState | `[]` |
| gpsDeny | GpsDenyModal | `DES-MOB-GPS-DENY` | deny · no POST |
| toast | success / error | `LinmToast` | **cấm** raw alert |

## 4. States (§E)

| state | UI |
|-------|-----|
| isLoading | spinner on appear GET |
| heroCheckedIn | hero title Đã chấm |
| saving | disable checkIn only |
| dayRows | 7-day section |
| gpsDenied | modal · no POST |
| empty | hero «—» · list `[]` |
| offline | toast · screen mở · CTA vẫn bật |

## 5. Bind (real-data §A+§B)

| uiField | API |
|---------|-----|
| hero / dayRows | GET `patrol/attendance-logs` |
| checkIn | POST `patrol/attendance-logs` + GPS lat/lng |
| report / day | nav siblings only · GET by id = sibling log |

**Cấm invent** attendance report/zones · ERP.*.

## 6. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html` |
| Android | `ui/prototype/android/index.html` |
| Query | `?empty=1` · `?checked=1` · `?deny=1` · `?offline=1` |

## 7. OUT / DEFER

| Item | Note |
|------|------|
| Face / NFC / QR | DEFER |
| Zone Kind D admin | P2 · API MISSING |
| Excel / export | **cấm** |
| supervise | feature riêng |
| siblings report/day/log | pending_confirm · **cấm** start trong task này |

## 8. Confirm

| | |
|--|--|
| design_confirm | **approve** (autoApprove=ON) |
| DoR | dual prototype · design · ux-analy · html-to-native-map · compact |
| next | `/agent-sa-mobile` · roles sau pending · **GAP-PKT-ROLE-01** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:15:00.000Z |
| contentHash | sha256:cham-cong-mobile-design-20261120 |
| contentHashPrior | sha256:cham-cong-mobile-hub-20261119 |
| sourceKind | peer_ctx · control-hint · real-data · po-compact · demo N/A |
