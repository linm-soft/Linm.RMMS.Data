# Design — tuan-kiem (mobile hub · Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `tuan-kiem` |
| title | [Design] [Mobile] Tuần kiểm |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_a10f0837`) |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse hub kit dual (cite `tuan-duong` · InspectHubPage) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `tuan-duong` — **cite only · cấm overwrite** · **≠** Activity `cuc/hoat-dong tuan-kiem` |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T05:55:00.000Z` |
| taskId | `task_a10f0837` |

## § Delta (new_page · BY-URL hub)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/tuan-kiem` · alias `/field/tuan-kiem` · zone `#sc-tuan-kiem` (web `TK-00`) |
| HERO | Live DTO only · trống → `—` · **cấm** sample QL.1 / Nguyễn Văn A · **ẩn** `checkInCount` (GAP-TK-CTX-05) |
| OPEN | idle → CTA **Mở ca** → sibling `tuan-kiem-mo-dot` · active → **Thêm ca** · **cấm** POST trên hub |
| ASSIGNED | start-options ListRow → mo-dot + `start` state |
| WORK | QuickGrid ×6 · needSession/pickSession toast · tan-suat không cần session |
| ACTIVE / ENDED | CardList / List+badge Xong → `tuan-kiem-detail` · staff\|self |
| OUT | typed CRUD · FilterBar/export · invent TuanKiemController · ERP.* · mfeStdUrl · gộp Activity · mock hero · KPI check-in |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (hub · FormMode=none) |
| Hub zones | title · inspect-hero · btn-open-inspect · inspect-assigned-routes · inspect-work · inspect-active · inspect-ended · toast |
| SSOT | control-hint · real-data §A+§B · PO compact |
| **reviewUrl** | iOS + Android file:// … `#sc-tuan-kiem` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Title] Tuần kiểm
[Hero idle] «Chưa mở ca» · — · CTA Mở ca → tuan-kiem-mo-dot
[Hero live] route · chainage · code · person · badge Đang tuần · tap → detail
[Hero multi] «Ca đang kiểm» · pick card trước work
[CTA] Mở ca / Thêm ca → tuan-kiem-mo-dot
[Assigned] Tuyến được giao · start-options → mo-dot + start
[Work ×6] Bảo vệ · Hư hỏng · ATGT · Nhật ký · Tần suất · Tạm dừng
[Active] Đợt đang kiểm · card → detail · ẩn checkInCount
[Ended] Đã kết thúc hôm nay · badge Xong · staff|self
[Toast] loadFail / needSession / pickSession · cấm alert
```

## 1. Pattern

| | |
|--|--|
| Surface | Field hub standalone · **không** Modal/Sheet CRUD · **không** segment tuần đường |
| FormMode | none · formPattern **N/A** |
| Action this slug | GET sessions (active+ended) + start-options · nav siblings · toast · **không** POST |
| Frame | iOS 390×844 · Android 412×915 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-TK-HUB` `#sc-tuan-kiem` | Tuần kiểm | title · hero* · btn · assigned · work · active · ended | siblings |
| `DES-MOB-TK-HERO-IDLE` | Hero idle | Empty + Mở ca | → `tuan-kiem-mo-dot` |
| `DES-MOB-TK-HERO-LIVE` | Hero live | route/chainage/code/person | → detail |
| `DES-MOB-TK-HERO-MULTI` | Hero multi | pick before work | pickSession |
| `DES-MOB-TK-ASSIGNED` | Tuyến giao | ListRow start-options | → mo-dot |
| `DES-MOB-TK-WORK` | Việc tuần kiểm | Tile ×6 | nhom/so/tan-suat/ket-ca |
| `DES-MOB-TK-ACTIVE` | Đợt đang kiểm | CardList | → detail |
| `DES-MOB-TK-ENDED` | Đã kết thúc hôm nay | List+badge | → detail |
| `DES-MOB-TABBAR` | Tab 5 | shell | — |

### IA lock

```
#sc-tuan-kiem
  → no active: hero-idle + btnOpenInspect(Mở ca) → tuan-kiem-mo-dot
  → 1 active: hero-live + Thêm ca · work dùng chosen
  → N active: hero-multi · pick card · warn pickSession trước work
  → assigned row → mo-dot state { start }
  → active/ended row → tuan-kiem-detail
  → work bao-ve|hu-hong|atgt → tuan-kiem-nhom
  → work nhat-ky → tuan-kiem-so
  → work tan-suat → /tan-suat (no session)
  → work tam-dung → tuan-kiem-ket-ca?action=tam-dung
  → load fail → toast · hub vẫn mở
```

## 3. Control inventory (slim · khớp control-hint)

| id | VN | controlHint | Kit |
|----|----|-------------|-----|
| pageTitle | Tuần kiểm | LargeTitle | `LinmLargeTitle` |
| inspect-hero | Ca / idle / multi | Hero | `LinmHeroCard` |
| btn-open-inspect | Mở ca / Thêm ca | PrimaryButton | `LinmPrimaryButton` |
| inspect-assigned-routes | Tuyến giao | ListRow | `LinmListRow` |
| inspect-work | Việc ×6 | QuickGrid | tile / `LinmListRow` |
| inspect-active | Đợt đang kiểm | CardList | `LinmListRow` |
| inspect-ended | Đã kết thúc hôm nay | List+badge | `LinmListRow` |
| toast.* | load / needSession / pickSession | Toast | `LinmToast` |

## 4. States (real-data §E)

| State | UI |
|-------|-----|
| idle | hero empty + Mở ca · work warn needSession |
| active1 | hero live · Thêm ca · work enabled |
| activeN | hero multi · pick · pickSession |
| ended | section ended + badge Xong |
| loadFail | toast + error block · **cấm** fake rows |
| empty assigned/active/ended | ẩn section hoặc empty copy |

## 5. OUT / cấm

- invent `api/v1/tuan-kiem` · ERP.* · mfeStdUrl  
- POST/PUT/findings trên hub  
- FilterBar / export / typed CRUD  
- KPI check-in native (GAP-TK-CTX-05)  
- overwrite `tuan-duong` · gộp Activity  
- re-scan demo (GAP-DES-DEMO-RESCAN-01)  
- mock hero / sample Km  

## 6. design_confirm

| | |
|--|--|
| Gate | `design_confirm` |
| Result | **approve** (autoApprove=ON) |
| Board | không chờ · chain SA next |
| Gaps design | GAP-MOB-TK-HUB-01..05 → PASS design surface |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T05:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| analyHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
