# UX analy — tuan-duong (mobile hub · Tuần đường · new_page)

**Sources:** `ui/prototype/ios` · `ui/prototype/android` · `ui/design.md` · control-hint · real-data · PO compact  
**Brand tokens:** primary `#0C84C0` · success `#34C759`/`#3CB448` · warn `#FF9500`/`#FCB43C` · surface iOS `#F2F2F7` · surface Android `#FFFBFE`  
**Peer:** `patrol-home` cite chrome/kit · **cấm** overwrite peer artifacts

## 1. IA

```
(auth) Login → Tab 5 field
  Tuần đường (selected) → #sc-tuan-duong DES-MOB-TD-HUB · route /tuan-duong
#sc-tuan-duong
  → no active: hero-empty + btn-open-session → tuan-duong-mo-ca
  → startOptions.* → POST patrol/sessions → toast · reload/detail
  → has active: hero-active live · map / check-in
  → pin → GPS → diem-tuan (+ lat/lng)
  → today → tuan-duong-detail
  → segAttendance → cham-cong
  → navSync / quick Lưu trữ → luu-tru
  → staff (!ordinary) · search · pager
  → cấm sheet CRUD · FilterBar · PUT kết-ca trên hub
```

- Tab **Tuần đường** = owner slug `tuan-duong` (hub BY-URL).
- Segment idx **0** Tuần đường · **1** Chấm công — **locked**.
- Sibling enqueue = `pending_confirm` · **cấm** start cùng task.
- **Cấm** re-scan demo (hash skip · GAP-DES-DEMO-RESCAN-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TD-HUB `#sc-tuan-duong` | Tuần đường | nav · large title · pill seg | top-bar · underline seg | POST / siblings |
| DES-MOB-TD-ACTIVE | Hero ca | `LinmHeroCard` | same | map / check-in |
| DES-MOB-TD-EMPTY | Hero empty | `LinmHeroCard` + CTA | same | Mở ca → mo-ca |
| DES-MOB-TD-START | Start options | `LinmListRow` | same | POST begin-shift |
| DES-MOB-TD-PIN | Pin | `LinmPrimaryButton` | same | GPS handoff |
| DES-MOB-TD-KPI | KPI 3 | `LinmKpiStrip` | same | live / — |
| DES-MOB-TD-TODAY | Hôm nay | `LinmListRow` | same | → detail |
| DES-MOB-TD-QUICK | Thao tác nhanh | `LinmListRow` | same | siblings |
| DES-MOB-TD-STAFF | Ca nhân sự | Search + list | same | ẩn ordinary |
| DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | shell |

## 3. Zone

### DES-MOB-TD-HUB / `#sc-tuan-duong`

| Zone | User thấy | Map | Native |
|------|-----------|-----|--------|
| Nav Lưu trữ | icon · badge 0 ẩn | `.nav-btn` / `.icon-btn` | `LinmTopBar` → `luu-tru` |
| Title | Tuần đường | `.large-title` | `LinmLargeTitle` |
| Segment | Tuần đường / Chấm công | `.seg` · `#patrol-segment` | `LinmSegment` |
| heroActive | live route · person · check · cover · signal | `#hero-active` · `patrol-hero*` | `LinmHeroCard` · empty=`—` |
| heroEmpty | Chưa có ca · — · **Mở ca** | `#hero-empty` · `#btn-open-session` | → mo-ca |
| startOptions | Tuyến bắt đầu | `#start-options` · `.row` | POST sessions |
| Pin | Ghim vị trí hiện tại | `#pin-here` | GPS handoff |
| KPI | 2/1/67% hoặc — | `.kpi-strip` · `patrol-kpi` | `LinmKpiStrip` |
| Today | PAT-* + điểm | `patrol-today*` | `LinmListRow` |
| Quick | roleCaps rows | `patrol-quick` | `LinmListRow` |
| Staff | Search + ca NV | `patrol-staff*` | ẩn ordinary |
| Toast | load/start/checkIn | `.toast` | `LinmToast` |
| Tab | Tuần đường on | `.tab` | `LinmTabBar` |

**Không** zone: FilterBar · export · typed CRUD · map live · Face/NFC · «Có mạng» · watermark · badge hardcode.

**States:**

| State | Hành vi |
|-------|---------|
| has active | heroActive · ẩn/đổi mở ca · KPI live |
| no active | heroEmpty + Mở ca · start-options |
| loading | skeleton hero · **cấm** block tab |
| error / offline | toast + empty/`—` · hub mở · **cấm** demo bind |
| begin-shift 409 | toast reuse · reload |
| pin GPS | FINE **hoặc** COARSE · không block load |
| ordinary | ẩn staff |
| empty fields | `—` · **cấm** sample QL.1 / Nguyễn Văn A |
| leave dirty | **N/A** |

## 4. Copy SSOT

| ✅ HTML / strings | ❌ Cấm |
|-------------------|--------|
| Tuần đường · Chấm công | Patrol EN |
| Ca đang chạy · Tốt/TB/Yếu/Mất mạng | «Có mạng» |
| Chưa có ca đang chạy · Mở ca · Bắt đầu ca | invent CTA EN |
| — (empty) | mapper sample Km / user / 07:20 |
| Đã ghi điểm tuần · Còn lại · Độ phủ | |
| Tiếp tục bản đồ · Ghi điểm tuần · Ghim vị trí hiện tại | openSheet |
| Lưu trữ · Ca nhân sự | AlertDialog |

Toast copy (real-data §F):  
- loadFail: `Không tải được danh sách phiên tuần đường.`  
- checkInFail: `Không tải được điểm tuần hôm nay.`

## 5. Brand

Primary `#0C84C0` · hero gradient `#086A9A`→`#0C84C0`→`#2A9AD4` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin CCCD · **cấm** M3 tím tab.

## 6. Signal

`LinmNetSignalMark` · hạng **Tốt / Trung bình / Yếu / Mất mạng**. **Cấm** «Có mạng» · tap-cycle product.

## 7. Pictogram

| Control | Motif | Kit |
|---------|-------|-----|
| Sync / Bell / Map / Plus / Pin / Walk / Check / Camera / Video / List / Search | `#i-*` cite peer | dual same `d=` |

## 8. Motion

Không `/wf-anim`. Segment instant · toast fade · push siblings standard · state toggle = preview only.

## 9. GAP

| ID | Note | Design |
|----|------|--------|
| GAP-MOB-TD-HUB-01 | Native route `/tuan-duong` · same hub RO | PASS wire |
| GAP-MOB-TD-HUB-02 | GET×3 + POST begin-shift · cấm invent ctrl | PASS |
| GAP-MOB-TD-HUB-03 | CTA → BY-URL siblings · không gộp sheet | PASS |
| GAP-MOB-TD-HUB-04 | cấm FilterBar/export/typed CRUD | PASS |
| GAP-MOB-TD-HUB-05 | live DTO only · empty → `—` | PASS |
| GAP-DES-DEMO-RESCAN-01 | hash skip · cấm re-scan | PASS |

## Version meta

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

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
