# Design — tai-san-ai-hitl (mobile sheet · HITL)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_51c9a476`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `tai-san-ai-hitl` |
| Title | [Mobile] Xác nhận nhận diện |
| Role | `design` |
| thisAction | Sheet HITL `#sc-tai-san-ai-hitl` · AA-10…AA-14 · GET Draft · RO meta · pin local · POST confirm\|dismiss · toast → hub |
| parent | `tai-san-ai` sau detect · route `/tai-san/ai/hitl/:id` · `:id` required |
| peer | web `AssetAiHitlPage` · `web-rmms-asset-ai` — **cấm** overwrite |
| siblings | detect OUT slug · thu-thap OUT · list Draft OUT |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · `LinmListRow` · MapKit/GMaps pin · `LinmPrimaryButton` · DangerButton · `LinmToast` · EmptyChrome · LeaveModal · TabBar shell |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web AA-10…14 · native dual |
| formPattern | HITL sheet · GET Draft · RO class/route/km/score · pin local drag · POST confirm\|dismiss · busy gate · leave-guard dirty pin |
| SCORE-01 | **SHOW** pill RO trên AA-11 · format `{Score}%` · **không** gate CTA (`GAP-MOB-TSAIH-SCORE-01` **closed**) |
| MAP-01 | dual MapKit (iOS) · Google Maps (Android) · draggable pin local · Note `pinLocal` · **cấm** invent map API (`GAP-MOB-TSAIH-PIN-01` **closed**) |
| analyHash | `sha256:tai-san-ai-hitl-control-hint-20261120` · `sha256:tai-san-ai-hitl-real-data-20261120` |
| updatedAt | `2026-11-20T00:40:00.000Z` |
| taskId | `task_51c9a476` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-ai-hitl.md` (PO created) |
| DEM | **N/A** · zones web `AA-10`…`AA-14` (hash skip) |
| CH | `_data-analy/tai-san-ai-hitl-control-hint.md` |
| RD | `_data-analy/tai-san-ai-hitl-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · confirmed |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` |

## 1. Pattern

| Surface | Full-screen push từ detect · scroll sheet · **tabs: none** · **filter: none** · **export: none** · **toolbar: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | TopBar **Xác nhận nhận diện** + back → leave-guard / hub `tai-san` · shell Tab 5 · tab **`home`** active |
| Action | Busy gate · confirm/dismiss disable **cả 2** khi `busy` · **không** Pattern B field-validate (RO + pin optional) |
| Leave | Dirty pin back → in-app modal · **cấm** system alert |
| SCORE | SHOW pill RO · **không** khóa CTA |
| Map | Clip map card · seed Lat/Lng GET · drag local · caption lat·lng |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-TSAIH` `#sc-tai-san-ai-hitl` | Xác nhận nhận diện | sheet + confirm/dismiss |
| `AA-10` navBack | Quay lại / Tài sản | leave-guard → hub `tai-san` |
| `AA-11` meta | Loại · Tuyến · Km · Độ tin cậy | ListRow RO + score pill |
| `AA-12` pinMap | Ghim vị trí vật thể | Map + draggable pin |
| `AA-13` btnConfirm | Xác nhận vào sổ | Primary · POST confirm |
| `AA-14` btnDismiss | Bỏ qua nhận diện sai | Danger · POST dismiss |
| `#imgRo` | (ảnh) | Image optional RO từ `ImageUrl` |
| `#pinHint` | lat · lng · hint | Caption 13 |
| `#toastOk` / `#toastErr` | Toast | ok / fail · **cấm** fake 200 |
| `#guestGate` | Đăng nhập… | Empty + CTA → login · **không** GET |
| `#emptyDraft` | Không tải bản nháp… | Empty + retry GET |
| `#loading` | Đang tải… | indicator GET |
| `#leave-modal` | Huỷ thay đổi? | Ở lại / Thoát |
| Shell Tab 5 | chrome | `LinmTabBar` · home |

### IA lock

```
tai-san-ai detect 200 → push /tai-san/ai/hitl/:id · #sc-tai-san-ai-hitl
  guest → guestGate · Đăng nhập → login · cấm GET
  signed-in → GET ai-vision/asset-candidates/{id}
    loading → #loading
    missing/fail → #emptyDraft + retry · cấm fake Draft
    200 → bind AA-11 RO · seed pin AA-12 · optional #imgRo
  score pill SHOW · không gate AA-13/14
  pin drag → dirty · pinHint update · leave-guard
  AA-13 confirm → busy both CTA · POST …/confirm · AssetTypeCode=AssetClass · Note pinLocal?
    200 → toastOkConfirm · hub tai-san replace
    fail → toastErr · giữ sheet · cấm fake ok
  AA-14 dismiss → busy both · POST …/dismiss · Note optional
    200 → toastOkDismiss · hub replace
    fail → toastErr · giữ sheet
  back dirty → #leave-modal · clean → hub
  OUT: detect/upload · Excel · invent path · ERP.* · mfeStdUrl · typed CRUD
```

**Cấm** invent hitl controller · Excel · ERP.* · mfeStdUrl · gộp detect · fake candidate · auto-confirm · system alert · re-scan demo.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Xác nhận nhận diện | `LinmTopBar` | LOOKUP `title.hitl` |
| navBack AA-10 | Quay lại | BackButton | iOS «Tài sản» · Android icon-only |
| imgRo | (ảnh) | Image RO optional | GET `ImageUrl` |
| class AA-11 | Loại đề xuất | `LinmListRow` RO | → confirm `AssetTypeCode` |
| route AA-11 | Tuyến | `LinmListRow` RO | RouteLabel\|RouteId |
| km AA-11 | Km | `LinmListRow` RO | SectionId |
| score AA-11 | Độ tin cậy | ListRow + **pill** RO | `{Score}%` · SHOW · no gate |
| pinMap AA-12 | Ghim vị trí | MapKit / GMaps | local drag · no API |
| pinHint | lat · lng | Caption 13 | dirty → leave |
| btnConfirm AA-13 | Xác nhận vào sổ | `LinmPrimaryButton` | busy only disable |
| btnDismiss AA-14 | Bỏ qua nhận diện sai | DangerButton | busy only disable |
| toastOk / toastErr | … | `LinmToast` | result / fail |
| guestGate | Đăng nhập… | EmptyChrome | → login |
| emptyDraft | Không tải bản nháp… | Empty + retry | reload GET |
| leaveModal | Huỷ thay đổi? | LeaveConfirm | dirty pin |

## 4. SCORE-01 lock (`GAP-MOB-TSAIH-SCORE-01`)

| Decision | Value |
|----------|-------|
| Show Score % on HITL | **yes** · pill RO trên row Độ tin cậy |
| Gate CTA by score | **no** |
| Format | `{Score}%` (vd 91%) · bind GET · **cấm** hardcode khi live OK |
| Proto | render pill mẫu · query `?score=` override demo only |
| Peer detect | Score **ẩn** trên `tai-san-ai` · bind tại đây |

## 5. MAP-01 lock (`GAP-MOB-TSAIH-PIN-01`)

| Decision | Value |
|----------|-------|
| iOS kit | **MapKit** `MKMapView` + draggable annotation |
| Android kit | **Google Maps** `MapView` / SupportMapFragment + draggable marker |
| Seed | GET Lat/Lng · không device GPS gate P1 |
| Write API | **none** · Note body `pinLocal={lat},{lng}` optional |
| Confirm without drag | OK · Note omit nếu chưa dirty |
| Locate chrome | optional recenter seed · **cấm** invent geocode |

## 6. reviewUrl (dual)

| Platform | reviewUrl |
|----------|-----------|
| iOS | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl` |
| iOS guest | same + `?guest=1` |
| iOS missing | same + `?missing=1` |
| iOS busy | same + `?busy=1` |
| iOS dirty | same + `?dirty=1` |
| Android | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl` |
| Android flags | same query set |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301.

## 7. Copy VN (parity dual)

| Key | Copy |
|-----|------|
| Title | **Xác nhận nhận diện** |
| Back (iOS) | **Tài sản** |
| Class | **Loại đề xuất** |
| Route | **Tuyến** |
| Km | **Km** |
| Score | **Độ tin cậy** |
| Pin section | **Ghim vị trí vật thể** |
| Pin hint | **Kéo ghim để chỉnh · chỉ lưu khi xác nhận** |
| Primary | **Xác nhận vào sổ** |
| Danger | **Bỏ qua nhận diện sai** |
| Toast OK confirm | **Đã xác nhận vào sổ** |
| Toast OK dismiss | **Đã bỏ qua ứng viên** |
| Toast Err | **Không xử lý được — thử lại** |
| Guest | **Đăng nhập để xác nhận nhận diện.** · CTA **Đăng nhập** |
| Empty | **Không tải được bản nháp.** · CTA **Thử lại** |
| Loading | **Đang tải…** |
| Leave | **Huỷ thay đổi?** · **Vị trí ghim chưa lưu sẽ bị mất.** · Ở lại / Thoát |
| Tabs | Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi |

## 8. Kit / icon map

| Demo | Kit | `#i-*` |
|------|-----|-------|
| TopBar | `LinmTopBar` | `#i-chevron-left` |
| Meta rows | `LinmListRow` | — |
| Score pill | pill chip | — |
| Map pin | MapKit / GMaps | `#i-mappin` |
| Primary | `LinmPrimaryButton` | — |
| Danger | DangerButton | — |
| Toast | `LinmToast` | — |
| Tab shell | `LinmTabBar` | `#i-home` `#i-mappin` `#i-warning` `#i-wrench` `#i-person` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual.

## 9. BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Load | GET `ai-vision/asset-candidates/{id}` |
| Confirm | POST `ai-vision/asset-candidates/{id}/confirm` · `AssetTypeCode` · `Note?` |
| Dismiss | POST `ai-vision/asset-candidates/{id}/dismiss` · `Note?` |
| Detect / upload | **OUT** → parent `tai-san-ai` |
| Map write | **OUT** · local only |

## 10. States

| State | UI |
|-------|-----|
| guest | guestGate · form ẩn · no GET |
| loading | #loading · CTA ẩn/disabled |
| missing | emptyDraft + retry |
| default | AA-11 filled · pin seed · CTA on |
| dirty | pin moved · leave-guard |
| busy | AA-13+14 disabled |
| success confirm | toast · hub replace |
| success dismiss | toast · hub replace |
| fail | toastErr · giữ sheet |
| dirty leave | leave-modal |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:40:00.000Z |
| versionGate | rechecked |
| contentHashPrior | sha256:tai-san-ai-hitl-control-hint-20261120 |
| taskId | `task_51c9a476` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
