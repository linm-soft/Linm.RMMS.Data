# UX analy — luu-tru (new_page · OfflineQueue `/luu-tru`)

**Sources:** `ui/prototype/ios` · `ui/prototype/android` · `ui/design.md` · `_data-analy` § Delta (hash skip · **cấm** re-scan)  
**Brand tokens:** primary `#0C84C0` · warn `#FCB43C` · surface iOS `#F2F2F7` · surface Android `#FFFBFE` · card `#FFFFFF`  
**Peer:** `patrol-offline` chrome reuse · **cấm** fork

## 1. IA

```
Tab 5 shell (IA 5 — không đổi)
  Home (#sc-home) tile «Lưu trữ»
  Me (#sc-me) row «Hàng đợi mất sóng» (+ badge pending local)
  Patrol quick «Lưu trữ»
    → push /luu-tru #sc-luu-tru DES-MOB-PAT-OFFLINE
#sc-luu-tru
  → Back «Trang Chủ» = pop parent
  → «Đồng bộ» = replay checkIn → POST patrol/sessions/{id}/check-ins
       · incident+body → POST incident/incidents
       · optional POST integration/sync/offline-batch receipt
  → Mất sóng về = auto cùng replay (observe `isOnline`)
  → Segment 0 = điểm tuần pending · 1 = sự cố pending
  → không child form / sheet / xóa từng bản ghi / conflict UI
```

- Màn **push** trên tab shell — **không** thay tab selected.
- Alias `/offline` → cùng surface.
- **Cấm** invent tab · GET queue API · layout fork peer.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-PAT-OFFLINE `#sc-luu-tru` | Dữ liệu lưu trữ | Nav text back + sync · segment · cards | same | Đồng bộ = replay |
| DES-MOB-PAT-OFFLINE-SEG | Segment 2 | `LinmSegment` | `LinmSegment` | filter |
| DES-MOB-PAT-OFFLINE-BANNER | Banner | `LinmBanner` warning | same | — |
| DES-MOB-PAT-OFFLINE-CARD | Rich card ×N | thumb 56 + status strip | same | display |
| empty / guestGate | EmptyChrome | dashed+title+hint · CTA | same | login (guest) |

## 3. Zone

### DES-MOB-PAT-OFFLINE / `#sc-luu-tru`

| Zone | Demo (user thấy) | Map | SwiftUI | Compose |
|------|------------------|-----|---------|---------|
| Nav back | «Trang Chủ» + chevron | `.nav-bar` / `.nav-btn` | `LinmTopBar` text leading | same |
| Nav title | Dữ liệu lưu trữ | `.nav-title` | TopBar title | TopAppBar |
| Nav sync | «Đồng bộ» text | `#btn-sync` | TopBar text trailing | same · **replay** |
| Segment | 2 tab | `.seg` | `LinmSegment` | same |
| Banner | wifi-off + copy | `.offline-banner` | `LinmBanner` | same |
| Card | title · mappin · content · time · Chờ gửi | `.rich-card` | rich card | same |
| Hidden payload | — | data attrs annotate | local store | sessionId + body |
| Empty / guest | EmptyChrome | `#offline-empty` | EmptyChrome | same |
| Toast | sync / empty / error | `.toast` | `LinmToast` | same |
| Busy | replay in-flight | loading | `LinmBusyOverlay` | same |

**Không** zone: tab 5 · «Có mạng» · watermark · form input · Export · clear-all.

**States:**

| State | Hành vi |
|-------|---------|
| default | segment 0 · pending cards · banner |
| empty (0 pending) | EmptyChrome dashed + `offline.empty.*` · **parity Android = iOS** |
| segment 1 empty | list rỗng · banner ẩn · toast / EmptyChrome |
| guest | guestGate Empty+CTA · sync disabled |
| sync OK full | toast N · remove 2xx · optional receipt |
| sync partial | toastPartial · **giữ** fail |
| sync fail/offline | toast · **giữ** queue · **cấm** alert |
| reconnect | `isOnline` false→true · auto replay · toast chỉ N>0 |
| post-sync | persist remaining · **cấm** re-seed |

## 4. Copy SSOT

| ✅ HTML / strings | ❌ Cấm trên máy |
|-------------------|-----------------|
| Dữ liệu lưu trữ | Offline queue EN |
| Trang Chủ | Back only icon |
| Đồng bộ | Sync EN only |
| Điểm tuần mất sóng · Sự cố mất sóng | đổi thứ tự tab |
| Tín hiệu yếu — ghi cục bộ, đồng bộ khi tín hiệu tốt | «Có mạng» boolean |
| Chờ gửi (pill ngắn) | status dài |
| Đã đồng bộ N bản ghi | N = apply OK · **không** clear mù |
| Đăng nhập để đồng bộ… | force sync guest |

## 5. Brand

Primary `#0C84C0` · warn `#FCB43C` · surface iOS `#F2F2F7` · surface Android `#FFFBFE` · card `#FFFFFF` · muted `#8E8E93`.

## 6. Signal

Banner = yếu sóng khi pending>0 trên tab hiện tại — **không** boolean «Có mạng».

## 7. Pictogram

| Control | Motif | SF | Material |
|---------|-------|-----|----------|
| Back | chevron + text | `chevron.left` | `ArrowBack` |
| Banner | wifi off | `wifi.slash` | `WifiOff` |
| Location | mappin | `mappin` | `Place` |
| Entry | sync | `arrow.triangle.2.circlepath` | `Sync` |

## 8. Motion

Không `/wf-anim`. Segment = instant filter · toast fade.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-LT-NAV-01 | slug → native `/luu-tru` | **CLOSED** · dual push list |
| GAP-MOB-LT-DATA-01 | local + replay | **CLOSED** · POST check-ins primary |
| GAP-MOB-LT-PEER-01 | peer chrome | **CLOSED** · reuse · **cấm** fork |
| GAP-MOB-LT-CRUD-01 | invent GET/CRUD | **CLOSED** · **cấm** |
| GAP-MOB-LT-EXPORT-01 | Export toolbar | **CLOSED** · Đồng bộ only |
| GAP-DES-DEMO-RESCAN-01 | Hash skip | **cấm** re-scan demo |
| GAP-TAB-01 | Segment order | idx 0 check-in · 1 incident — locked |
| GAP-MOB-ALIGN-01 | Dual parity | Cùng zones + copy |
| GAP-MOB-ACT-01 | 1 action | List only · **cấm** gộp form |
| GAP-MOB-ACT-02 | child sheet | **none** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T12:05:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
