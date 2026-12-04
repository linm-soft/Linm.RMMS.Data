# UX analy — cham-cong-day

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/cham-cong-day-control-hint.md` (hash skip) · po-compact  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` / `#34C759` · warn `#FCB43C` · surface iOS `#F2F2F7` · Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
Login → Tab 5 Tuần đường → #sc-patrol-home → segment Chấm công → /cham-cong
  → tap day row → push /cham-cong/day/:key · #sc-attendance-day DES-MOB-ATT-DAY  ← this pack
  Back → pop cham-cong
  Appear → GET patrol/attendance-logs · filter dayKey · bind hero + summary + logs
  Empty count=0 → EmptyChrome · badge Nghỉ · **cấm** demoDays
  GET fail → empty + toast · screen mở · **cấm** fake 200
  Tap log → push /cham-cong/log/:id · live Id · **cấm** toast-only · **cấm** fake UUID
  không child form / sheet / segment
```

In-page tabs: **none** (shell tab `field` giữ). Filter: **none**. Export: **none**.  
packKind: **list** (PO chốt · full screen · **không** bottom-sheet).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-ATT-DAY `#sc-attendance-day` | Chi tiết ngày công | nav-bar · back «Chấm công» | top-bar · icon-only back | RO detail |
| DES-MOB-TABBAR | Tab 5 | Tuần đường on | same | shell |

## 3. Zone

### DES-MOB-ATT-DAY

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Header | Back · Chi tiết ngày công | `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| Hero | dayTitle 28/24 · badge | `.hero` + `.badge` | Text + `LinmBadge` | same |
| Summary | Khoảng giờ · Tuyến · Số lần | `.card-group` `.row` | `LinmListRow` | same |
| Section | Các lần chấm | `.section-label` | `LinmSectionLabel` | same |
| Logs | time · sub · badge | `.row` tappable | `LinmListRow` | same |
| Empty | Không có lần chấm… | empty | `LinmEmptyChrome` | same |
| Toast | lỗi / feedback | `.toast` | `LinmToast` | same |
| Tab | 5 · Tuần đường | `.tab` | `LinmTabBar` | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET + filter dayKey · bind summary + logs |
| empty | count=0 · Nghỉ · EmptyChrome · hide section |
| loading | nhẹ · **cấm** block tab |
| error / offline | empty + toast · **cấm** demoDays |
| missing dayKey | pop hub + toast |
| tap log | push `cham-cong-log` + live Id |
| leave dirty | N/A — RO |

**OUT:** filter · export · Excel · hub POST · report · supervise · ERP.* · demoDays · raw alert · embed map · mfeStdUrl.

## 4. Copy SSOT

Chi tiết ngày công · Chấm công · T7 09/08 · Đủ công · Đã chấm · Nghỉ · Lệch zone · Khoảng giờ · 07:05 – 16:40 · Tuyến · ca · Số lần chấm · 2 lần chấm · Các lần chấm · Trong vùng · Ngoài vùng · Không có lần chấm trong ngày · Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi

**Cấm trên máy:** «Có mạng» · device label · «Phiên bản Gói N» · invent QL.1 / Ca sáng khi missing · hub hero/segment copy · report/supervise copy.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` / `#34C759` · warn `#FCB43C` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-attendance-day`. **Cấm** «Có mạng» · **cấm** tap-cycle proto.

## 7. Pictogram

| Control | Motif | SF | Material |
|---------|-------|-----|----------|
| Back | `#i-chevron-left` | `chevron.left` | `ArrowBack` |
| Tab Tuần đường | map | `map` | `Route` |

**Cấm** invent `#i-*` mới P1 ngoài bảng. Log rows = text ListRow.

## 8. Motion

Không `/wf-anim` trên detail `cham-cong-day`.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-CCD-NAV-01 | VN slug queued | Dual `/cham-cong/day/:key` · dayKey+dayTitle |
| GAP-MOB-CCD-SCR-01 | Thiếu màn VN | Design ship dual `#sc-attendance-day` |
| GAP-MOB-CCD-API-01 | GET + filter | reuse · Step 4b N/A · **cấm invent** |
| GAP-MOB-CCD-EMPTY-01 | demo SSOT | live-only Nghỉ / fail toast |
| GAP-MOB-CCD-PACK-01 | peer sheet vs BY-URL list | **list** · full screen · **không** sheet |
| GAP-MOB-CCD-LOG-01 | toast P1 | push `cham-cong-log` · **cấm** start sibling |
| GAP-TAB-01 | Tab index | shell `field` · `tabs: none` surface |
| GAP-TYP-01 | Type | caption/section **13** · hero ≥**24/28** · rows ≥**16** |
| GAP-DES-DEMO-RESCAN-01 | Hash skip | **Cấm** re-scan · dùng control-hint + real-data |
| GAP-ALIGN-01 | Dual chrome | Cùng zones + copy · back HIG vs Material OK |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:20:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-control-20261120 |
| taskId | `task_accef34f` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
