# Design — tai-san-thu-thap (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_25073dec`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `tai-san-thu-thap` |
| Title | [Mobile] Thêm tài sản thủ công |
| Role | `design` |
| thisAction | Sheet create Pattern B · AC-02..AC-10 · GPS RO · photos local · POST `Source=manual` |
| parent | hub `tai-san` tile collect · back · dirty leave · **không** gộp list/AI/adjust |
| peer | web `AssetCollectPage` / `asset-collect` — **cấm** overwrite |
| siblings | `tai-san` (hub success/cancel) · **không** enqueue media/Excel |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · TextInput · Select · SearchInput · PhotoRow · Banner · Primary/Secondary · LeaveConfirm · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `AssetCollectPage` zones `AC-*` |
| formPattern | create · Pattern B (CTA luôn bật trừ `saving` · GPS deny on submit) |
| analyHash | `sha256:tstt-ch-20261119a` |
| updatedAt | `2026-11-20T03:10:00.000Z` |
| taskId | `task_25073dec` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-thu-thap.md` |
| DEM | **N/A** · zone web `AC-*` (hash skip) |
| CH | `_data-analy/tai-san-thu-thap-control-hint.md` |
| RD | `_data-analy/tai-san-thu-thap-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-02..AC-10 |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |

## 1. Pattern

| Surface | Full-screen push từ hub `tai-san` · scroll form · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | TopBar «Thêm tài sản thủ công» + back · **không** TabBar trên slug |
| Action | Pattern B validate → banner `string[]` + inline · POST create → toast code → hub replace |
| Leave | Dirty back/Hủy → modal «Huỷ thay đổi?» · **cấm** raw UIAlert |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-ASSET-COLLECT` `#sc-tai-san-thu-thap` | Thêm tài sản thủ công | form + Lưu/Hủy |
| `acGuestGate` | Đăng nhập để thêm tài sản. | Đăng nhập → `/trang-chu` |
| `AC-02` `#name` | Tên tài sản | TextInput * |
| `AC-03` `#type` | Loại tài sản | Select * |
| `AC-04` `#route` | Tuyến đường | SearchInput * · no seed |
| `AC-05` `#kmFrom` / `#kmTo` | Km từ / đến | TextInput * / optional |
| `AC-06` `#status` | Tình trạng | Select * · default `tot` |
| `AC-07` `#gps` | Vị trí định vị | Text RO · retry · **cấm** gõ tay |
| `AC-08` `#photos` | Ảnh (thiết bị) | PhotoRow · local · ≥1 UI |
| `AC-09` `#btnSubmit` | Lưu | Primary · Pattern B |
| `AC-10` `#btnCancel` | Hủy | Secondary · leave if dirty |
| `#errBanner` | lỗi bắt buộc | BannerDanger `string[]` |
| `#leave-modal` | Huỷ thay đổi? | Ở lại / Thoát |
| `#toastOk` / `#toastFail` | Toast | created / error |

### IA lock

```
tai-san tile collect → /tai-san/thu-thap · #sc-tai-san-thu-thap
  guest → acGuestGate · Đăng nhập → /trang-chu
  appear signed-in → GET init-data + asset-types · optional patrol/sessions prefill
  edit → dirty · CTA Lưu luôn bật (Pattern B) trừ saving
  route type → SearchInput road-routes/search · 0 match → "--"
  GPS → device Lat/Lng RO · retry · deny báo lúc submit
  photos → local only · UI ≥1 · media POST GAP-MOB-ASSET-COLLECT-MEDIA-01
  Lưu → validationAttempted · banner+inline · scroll first error
    valid → POST asset/road-assets Source=manual
      200 → toast «Đã tạo {code}» · replace → /tai-san
      fail → toastFail · giữ form · cấm fake ok
  Hủy / back dirty → #leave-modal · Ở lại / Thoát → hub
  back clean → pop → /tai-san
```

**Cấm** invent CollectController · media POST · Excel · ERP.* · mfeStdUrl · demoItems · gõ tay GPS · FilterBar · AI/adjust/list gộp.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Thêm tài sản thủ công | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | → `tai-san` · dirty leave |
| name AC-02 | Tên tài sản | `LinmTextField` | POST `Name` |
| type AC-03 | Loại tài sản | Select | GET asset-types → `Type` |
| route AC-04 | Tuyến đường | SearchInput | GET search → `Route` · no seed |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | `KmFrom` * · `KmTo` opt |
| status AC-06 | Tình trạng | Select | init-data · default `tot` |
| gps AC-07 | Vị trí định vị | Text RO | Lat/Lng · deny on submit |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | `LinmPrimaryButton` | Pattern B · only saving disable |
| btnCancel AC-10 | Hủy | Secondary | leave if dirty |
| errBanner | … | BannerDanger | after attempt |
| leave | Huỷ thay đổi? | LeaveConfirm | DES-LEAVE |
| filter / export | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| guest | `acGuestGate` · CTA Đăng nhập |
| loading | «Đang tải…» catalogs |
| empty | form blank · status default tot · CTA on |
| editing | dirty · CTA on (Pattern B) |
| invalid | errBanner + inline · CTA still on · scroll first |
| gpsDeny | báo lúc submit (`error.gpsRequired`) · CTA not locked early |
| saving | disable CTA · fields locked |
| success | toastOk code · nav hub |
| fail | toastFail · keep form · **cấm** fake 200 |
| leave-confirm | `#leave-modal` |
| catalogsFail | loadLookups + retry · status fallback ok |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `#sc-tai-san-thu-thap` · `AC-02`…`AC-10` · `errBanner` · `acGuestGate` |
| SSOT | control-hint · AssetCollectPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Thêm tài sản thủ công
[guest]      acGuestGate (?guest=1)
[banner]     #errBanner Pattern B string[]
[form]       AC-02 name · AC-03 type · AC-04 route search
             AC-05 kmFrom/kmTo · AC-06 status · AC-07 gps RO
             AC-08 photos local
[cta]        AC-09 Lưu · AC-10 Hủy
[toast]      #toastOk · #toastFail
[leave]      #leave-modal dirty
[OUT]        Excel · FilterBar · TabBar · map engine · typed GPS
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| success | `#3CB448` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card | `#FFFFFF` |
| label / muted | `#1C1C1E` / `#8E8E93` |

**Cấm** skin đỏ Ministry / CCCD (`GAP-MOB-BRAND-01`).

## 7. BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| init | `GET mobile-bff/api/v1/asset/road-assets/init-data` |
| types | `GET mobile-bff/api/v1/integration/asset-types` |
| routes | `GET mobile-bff/api/v1/integration/road-routes/search` |
| prefill opt | `GET mobile-bff/api/v1/patrol/sessions` |
| create | `POST mobile-bff/api/v1/asset/road-assets` · `Source=manual` |
| media | **GAP** · local only P1 |

## 8. Confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** (autoApprove=ON) |
| kit_missing_confirm | implement_kit |
| next | `/agent-sa-mobile` |
| open questions | none · media GAP documented |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T03:10:00.000Z` |
| contentHash | sha256:tstt-des-20261120a |
| analyHash | sha256:tstt-ch-20261119a |
| taskId | `task_25073dec` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
