# Control hint — tai-san-thu-thap (mobile · Thêm tài sản thủ công `/tai-san/thu-thap`)

| | |
|---|---|
| feature | `tai-san-thu-thap` |
| title | Thêm tài sản thủ công |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live (`edit_page` peer CTX web) |
| status | **done** |
| taskId | `task_0f3a9d7f` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetCollectPage.tsx` zones `AC-*` |
| ctx | `docs/context/features/tai-san-thu-thap.md` · peer cite `asset-collect.md` · `web-rmms-asset-collect.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetCollect/AssetCollectPage.tsx` |
| webRoute | `/tai-san/thu-thap` · alias `/asset/collect` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T20:00:00.000Z` |
| thisAction | **Sheet create form** · Pattern B · SearchInput route · GPS-on-submit · POST create · **cấm** invent CollectController / media / Excel |

**Cấm:** invent API ngoài road-assets + integration catalogs · ERP.* · mfeStdUrl · ship form từ `demoItems` · watermark · gõ tay lat/lng · gộp AI/adjust/list.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tai-san-thu-thap-bff-endpoints.md`](tai-san-thu-thap-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tai-san-thu-thap-action-tree.md`](tai-san-thu-thap-action-tree.md) | 7 tree + share |
| [`tai-san-thu-thap-real-data.md`](tai-san-thu-thap-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetCollectPage.tsx` · zones `AC-02`…`AC-10` · guest/loading/errBanner/leave |
| Lookup | `lookupStatic.ts` · `ASSET_COLLECT_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-collect')` |
| Paths | `paths.ts` · hub `/tai-san` · home `/trang-chu` |
| Entry parent | hub `tai-san` tile collect · alias `/asset/collect` |
| API | `assetCollectEndpoint` · init · types · routes search · session prefill · create |
| BE | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` |
| BFF | `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` · Integration catalog |
| URL-MAP | `/tai-san/thu-thap` · slug `tai-san-thu-thap` · kind **sheet** · POST + catalogs |
| BY-URL | `tai-san-thu-thap` · sheet · yes |
| Delta web | `web-rmms-asset-collect.md` · SUBMIT-VALIDATE Pattern B |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + AssetCollectPage) | Surface |
|----|---------|----------------------------------|---------|
| GAP-MOB-TSTT-FORM-01 | slug specs draft | Native route `/tai-san/thu-thap` · sheet form AC-* | screen |
| GAP-MOB-TSTT-POST-01 | — | POST `asset/road-assets` · Source=`manual` · toast code | BFF |
| GAP-MOB-TSTT-VAL-01 | — | Pattern B · banner `string[]` + inline · CTA luôn bật (trừ saving) | form |
| GAP-MOB-TSTT-GPS-01 | — | GPS RO · deny báo lúc submit · **cấm** fake / gõ tay | gps |
| GAP-MOB-TSTT-ROUTE-01 | — | SearchInput + road-routes/search · no seed · missing→`--` | search |
| GAP-MOB-TSTT-MEDIA-01 | — | Photo local · media POST **MISSING** | GAP |
| GAP-MOB-TSTT-TOOL-01 | — | toolbar/export Excel **N/A** · **cấm** invent | pack |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · Excel · AI/adjust/list · typed CRUD sibling.

## UI control — `#sc-tai-san-thu-thap` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Thêm tài sản thủ công | Text | ≥16 | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | 16 | shell / `LinmTopBar` | → hub `tai-san` · dirty→leave |
| guestGate | Đăng nhập để thêm tài sản. | EmptyChrome | ≥16 | empty | `acGuestGate` |
| guestLogin | Đăng nhập | PrimaryButton | ≥16 | CTA | → `/trang-chu` |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| errBanner | lỗi bắt buộc | BannerDanger `string[]` | 13–16 | alert | sau `validationAttempted` |
| name `AC-02` | Tên tài sản | TextInput * | label **13** / field **≥16** | | LOOKUP `field.name` → `Name` |
| type `AC-03` | Loại tài sản | Select * | ≥16 | | GET asset-types · `Type` |
| route `AC-04` | Tuyến đường | **SearchInput** * | ≥16 | phone search | road-routes/search · **không** seed |
| kmFrom `AC-05` | Km từ | TextInput * | ≥16 | | `KmFrom` |
| kmTo `AC-05` | Km đến | TextInput | ≥16 | | optional `KmTo` |
| status `AC-06` | Tình trạng | Select * | ≥16 | | init-data · default `tot` |
| gps `AC-07` | Vị trí định vị | Text RO * | ≥16 | | Lat/Lng · retry · **cấm** gõ tay |
| photos `AC-08` | Ảnh (thiết bị) | PhotoRow | — | camera | local · media GAP |
| btnSubmit `AC-09` | Lưu | PrimaryButton | ≥16 | CTA | always on · only `saving` disable · POST |
| btnCancel `AC-10` | Hủy | SecondaryButton | ≥16 | | → hub · dirty leave |
| leave modal | Huỷ thay đổi? | Modal | 13–17 | DES-LEAVE | stay / go hub |
| toastOk | Đã tạo {code} | Toast | 13–16 | | after POST 200 |
| toastFail | Không tạo tài sản. Thử lại. | Toast | 13–16 | | after POST fail · **cấm** fake ok |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Thêm tài sản thủ công | Text | * | LOOKUP | shell |
| name | Tên tài sản | TextInput | * | local → POST `Name` | |
| type | Loại tài sản | Select | * | GET asset-types → `Type` | |
| route | Tuyến đường | SearchInput | * | GET road-routes/search → `Route` | no seed |
| kmFrom | Km từ | TextInput | * | local → `KmFrom` | |
| kmTo | Km đến | TextInput | | local → `KmTo` | optional |
| status | Tình trạng | Select | * | GET init-data → `Status` | default `tot` |
| lat/lng | Vị trí | Text RO | * | geolocation → `Lat`/`Lng` | deny on submit |
| photos | Ảnh | PhotoRow | * (UI) | local | media POST GAP |
| source | — | — | * | const `manual` | service default |
| btnSubmit | Lưu | Button | * | POST create | Pattern B |
| btnCancel | Hủy | Button | | nav hub | leave if dirty |
| empty/error catalogs | … | Text / retry | | load fail | LOOKUP `error.loadLookups` |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet form · không segment. Entry từ hub `tai-san` tile collect.

## § Demo dual

Cùng copy VN từ `ASSET_COLLECT_LOOKUP_STATIC` · cùng zones `AC-*` · cùng auth gate · cùng Pattern B · cùng POST create. **Cấm** invent FAB / Excel / AI tab / gõ tay GPS.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | N/A (form sheet · không list filter) | **cấm** invent Kind B FilterBar |
| Toolbar export | Excel **N/A** (SUBMIT override) | **cấm** invent export |
| Grid Kind B | **không** | form fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | pin RO · deny → báo lúc submit · **cấm** fake |
| camera | **yes** | local photos · media upload GAP |
| offline | no | POST fail → toast · **cấm** fake 200 |
| map | no | GPS text only · **không** map engine |
| biometric | no | |
| push | no | |
| token | **required** | guest → login / home |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Empty + CTA Đăng nhập → `/trang-chu` |
| Appear signed-in | GET init + types · optional session prefill |
| Submit invalid | Pattern B banner + inline · scroll first error |
| GPS deny | báo lúc submit · **không** khóa CTA trước |
| Submit ok | POST · toast `Đã tạo {code}` · navigate hub replace |
| Submit fail | toast error · giữ form · **cấm** fake ok |
| Cancel / Back dirty | leave modal |
| Photos | local only P1 · **không** invent media API |
| Back clean | pop → `tai-san` |

## UNCLEAR

**none** on live create path — `RoadAssetsController` POST + Integration catalogs + `RoadAssetsMobileController` chốt. Media upload = **GAP** documented (không block DoR form create).

## Handoff → PO

- packKind=`sheet` · formPattern=create (Pattern B) · AC = auth + catalogs + route search + GPS + photos local + POST create + leave + empty/error
- Media = GAP · **không** invent path
- Prefill ca = optional · không enqueue patrol
- **cấm** AC Excel / invent CollectController / gộp AI-adjust-list

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T20:00:00.000Z` |
| contentHash | sha256:tstt-ch-20261119a |
| sources | AssetCollectPage.tsx · lookupStatic.ts · paths.ts · RoadAssetsMobileController.cs · URL-MAP `/tai-san/thu-thap` · web-rmms-asset-collect.md |
| versionGate | ok |
| taskId | `task_0f3a9d7f` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
