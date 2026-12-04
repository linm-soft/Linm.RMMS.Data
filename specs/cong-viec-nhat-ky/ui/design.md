# Design — cong-viec-nhat-ky (mobile list · Nhật ký công việc)

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| title | [Design] [Mobile] Nhật ký công việc / Nhật ký xử lý |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON · `design_confirm`) |
| design_confirm | **approve** (`task_39c55563`) |
| packKind | **`list`** (PO chốt · BY-URL · surface timeline `WORK-G` · **≠** overwrite peer `mnt-log`) |
| changeScope | `new_page` |
| stack | `native_dual` |
| formPattern | N/A (readonly timeline · **không** Primary write) |
| kit_missing_confirm | **N/A** — TopBar · ListRow · TimelineList/LinmList · Empty · ghost Button · Toast · TabBar (cite `cong-viec` · peer `mnt-log`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/android/index.html` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` · `po/requirement.md` |
| prior · data_analy | `confirmed` · hash skip `sha256:cong-viec-nhat-ky-control-hint-20261120` · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHashPrior | `sha256:cong-viec-nhat-ky-control-hint-20261120` |
| realDataHash | `sha256:cong-viec-nhat-ky-real-data-20261120` |
| contentHash | `sha256:cong-viec-nhat-ky-design-list-20261120a` |
| peer cite | `mnt-log` · `web-rmms-mnt-log` · parent `cong-viec` — **không overwrite** |
| updatedAt | `2026-11-20T00:20:00.000Z` |
| taskId | `task_39c55563` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| workflowVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.18.1` |
| versionGate | `ok` |

## 0. Context

| ID | Path |
|----|------|
| CTX | `docs/context/features/cong-viec-nhat-ky.md` |
| DA | `_data-analy/cong-viec-nhat-ky-control-hint.md` · `…-real-data.md` · `…-bff-endpoints.md` · `…-action-tree.md` |
| PO | `po/requirement.md` · AC-NAV…AC-AUTH |
| DEM | `ui/prototype/{ios,android}/index.html` · zone `WORK-G` · `#sc-cv-nhat-ky` |
| peer | `mnt-log` (cite parity) · parent `cong-viec` act.log |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView-as-app / ERP.* / invent `api/v1/cong-viec-nhat-ky` / `…/logs` / export / typed CRUD / POST progress / composer chat / fake timeline / overwrite peer.  
**Hash skip:** inventory + controlHint + real-data §A+§B — **cấm** re-scan demo.

## 1. Pattern

| Surface | Push screen `#sc-cv-nhat-ky` · zone `WORK-G` · entry parent `cong-viec` act.log (**done only**) · back → `cong-viec` |
| Action this slug | GET `maintenance/work-orders/{id}` (+ init-data opt) · derive timeline · empty/retry/toast · **readonly** |
| Frame | iOS 390×844 · Android 412×915 |
| Filter / tabs / toolbar / export | **none** · back only · shell Tab 5 **giữ** · work active |
| Map | **none** |
| BFF | GET `{id}` primary · init-data opt · Mobile.Bff · DOMAIN Maintenance · **cấm** invent logs / ERP.* |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CVNK` `#sc-cv-nhat-ky` `WORK-G` | Nhật ký công việc | TopBar · woHeader · section · timeline · empty · roHint |
| `DES-MOB-CVNK-HDR` `#wo-header` | Header WO | code · title · status · route · type · RO |
| `DES-MOB-CVNK-TL` `#timeline` | Nhật ký xử lý | derive newest-first |
| `DES-MOB-CVNK-EMPTY` `#empty` | Empty / missing / fail | «Chưa có nhật ký» + retry / back |
| `DES-MOB-CVNK-TOAST` `#toast` | Toast | loadError / offline · **cấm** raw alert |
| Shell Tab 5 | chrome | work active · **không** invent tab |

### IA lock

```
cong-viec (act.log · status=done)
└── cong-viec-nhat-ky / WORK-G / #sc-cv-nhat-ky   ← THIS
    ├── back → cong-viec
    ├── woHeader (GET {id})
    ├── section «Nhật ký xử lý»
    ├── timeline derive (newest-first)
    ├── empty / retry / back / toast / roHint
    └── OUT: chat · progress write · export · logs API
```

## 3. reviewUrl (dual — REQUIRED)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/ios/index.html` |
| iOS missing | `?missing=1` | `…/ios/index.html?missing=1` |
| iOS empty | `?empty=1` | `…/ios/index.html?empty=1` |
| iOS fail | `?fail=1` | `…/ios/index.html?fail=1` |
| iOS loading | `?loading=1` | `…/ios/index.html?loading=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/android/index.html` |
| Android missing/empty/fail/loading | same query | `…/android/index.html?…` |

**Cấm** board path chỉ `index.html` (`GAP-MOB-DES-PFX-01`) · **cấm** `mfeStdUrl`.

## 4. Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + **Công việc** | icon-btn chevron |
| Title | **Nhật ký công việc** 17 | TopAppBar ~20 |
| Shell | Tab 5 · **work** | NavigationBar 5 · work |
| Primary CTA | **none** | same |
| Surface | full screen `#sc-cv-nhat-ky` | same |

## 5. Field inventory (kit dual · control-hint)

| Field | VN | Kit dual | Bind |
|-------|----|----------|------|
| pageTitle | Nhật ký công việc | `LinmLargeTitle` / `LinmTopBar` | LOOKUP |
| back | Công việc | system leading | → `cong-viec` |
| woCode | (code) | `LinmListRow` | GET `{id}` |
| woTitle | (title\|\|code) | `LinmListRow` title | GET |
| woStatus | badge VN | badge + row | GET + init |
| woRouteName | (tuyến) | caption | GET optional |
| woWorkType | (loại) | caption | init-data optional |
| sectionLog | Nhật ký xử lý | SectionLabel 13 | LOOKUP |
| timeline.* | mốc | TimelineList / `LinmList` | derive P1 · newest-first |
| tlAt / tlBody | caption / body | 13 / ≥16 | CreatedAt/DueAt/UpdatedAt |
| listLoading | Đang tải… | indicator | GET in-flight |
| emptyTitle | Chưa có nhật ký | EmptyChrome | missing / 0 derive |
| emptyRetry | Thử lại | ghost Button | reload GET |
| emptyBack | Về danh sách | ghost Button | → `cong-viec` |
| bannerMissing | Thiếu mã công việc… | banner | missing `?id=` |
| toastErr | Không tải được công việc (404). | `LinmToast` | fail/offline |
| roHint | Nhật ký chỉ xem, lấy theo công việc. | caption | LOOKUP |
| export / CRUD / POST / logs | — | **OUT** | **cấm invent** |

### Status VN map

| API | VN | chrome |
|-----|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

### Timeline derive (P1 · newest-first)

| kind | when | body VN | at |
|------|------|---------|-----|
| `done` | status=done | Hoàn thành | `UpdatedAt` |
| `note` | Note≠"" | {Note} | `UpdatedAt` |
| `progress` | %>0 hoặc in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| `description` | Description≠"" | Mô tả: {Description} | `CreatedAt` |
| `due` | DueAt set | Hạn: {fmt} | `DueAt` |
| `created` | always | Tạo công việc | `CreatedAt` |

Prototype SSOT default: done · progress 100% · note · due · description · created — **Design gate** · Dev **cấm** ship mock khi GET fail.

## 6. Copy VN (parity dual)

| Key | Copy |
|-----|------|
| Title | **Nhật ký công việc** |
| Back (iOS) | **Công việc** |
| WO labels | Công việc · Mã · Tình trạng · Tuyến · Loại |
| WO SSOT sample | Nạo cống · CV-20260809-0002 · Đã hoàn thành · QL1 · Bảo dưỡng |
| Section | **Nhật ký xử lý** |
| Empty | **Chưa có nhật ký** |
| Retry / Back | **Thử lại** / **Về danh sách** |
| Missing | **Thiếu mã công việc. Mở từ danh sách công việc để xem nhật ký.** |
| Fail toast | **Không tải được công việc (404).** |
| Offline | **Mất sóng — không giả dữ liệu.** |
| Loading | **Đang tải…** |
| roHint | **Nhật ký chỉ xem, lấy theo công việc.** |
| Dash | `—` |

## 7. SF ↔ Material icon

| `#i-*` | SF Symbol | Material |
|--------|-----------|----------|
| `#i-chevron-left` | `chevron.left` | `ArrowBack` |
| `#i-home` | `house` | `Home` |
| `#i-mappin` | `mappin` | `Place` |
| `#i-warning` | `exclamationmark.triangle` | `Warning` |
| `#i-wrench` | `wrench` | `Build` |
| `#i-person` | `person` | `Person` |

Entry parent act.log = `cong-viec` — **không** reimplement trên pack. Timeline dots = CSS chrome. **Cấm** invent `#i-*`.

## 8. UX / parity gates

| Artifact | Path | Status |
|----------|------|--------|
| ux-analy §1–§9 | `ui/ux-analy.md` | **done** |
| html-to-native-map | `ui/html-to-native-map.md` | **done** |
| dual prototype | `ui/prototype/{ios,android}/index.html` | **done** · `#sc-cv-nhat-ky` · `WORK-G` |
| design_confirm | autoApprove ON | **approve** |

Must open **0** · peer cite parity · **không** overwrite `mnt-log`.

## 9. Open / handoff

| Id | Note |
|----|------|
| GAP-MOB-CVNK-HIST-01 | History API DEFER · P1 derive · SA |
| GAP-MOB-CVNK-URLMAP-01 | URL-MAP drift → GetById · SA |
| GAP-MOB-CVNK-ENTRY-01 | Entry done-only · parent |
| GAP-MOB-CVNK-CMT-01 | Comments = `cong-viec-trao-doi` |
| GAP-MOB-CVNK-PACK-01 | **closed** list |

Next: `/agent-sa-mobile` · **cấm** start role khác trong task này (`GAP-PKT-ROLE-01`).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-design-list-20261120a |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
