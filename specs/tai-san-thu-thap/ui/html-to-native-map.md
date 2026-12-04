# html-to-native-map — tai-san-thu-thap

**Sources:** dual `#sc-tai-san-thu-thap` · DA controlHint · PO · real-data §B · map skill `html-to-native-map.md`  
**changeScope:** `new_page` · packKind sheet · Pattern B create  
**Cấm** WebView bọc HTML · invent CollectController / media POST / Excel · ERP.* · demoItems SSOT · mfeStdUrl

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-ASSET-COLLECT | Header | `.nav` / `.top-bar` · title | `LinmTopBar` | same | title 17 / ~20 |
| navBack | Leading | `.back` chevron | system back | icon-btn | leave-dirty → `tai-san` |
| acGuestGate | Empty | `#acGuestGate` | EmptyChrome | same | → `/trang-chu` |
| errBanner | Banner | `#errBanner` | BannerDanger | same | Pattern B `string[]` |
| name AC-02 | TextInput | `#name` | `LinmTextField` | same | POST `Name` |
| type AC-03 | Select | `#type` | Select | same | GET asset-types |
| route AC-04 | SearchInput | `#route` | SearchInput | same | road-routes/search · no seed |
| kmFrom/kmTo AC-05 | TextInput | `#kmFrom` `#kmTo` | TextField | same | KmTo optional |
| status AC-06 | Select | `#status` | Select | same | init-data · default tot |
| gps AC-07 | Text RO | `#gps` + retry | Text+Button | same | Lat/Lng · **cấm** edit |
| photos AC-08 | PhotoRow | `#photos` | PhotoRow | same | local · media GAP |
| btnSubmit AC-09 | Primary | `#btnSubmit` | `LinmPrimaryButton` | same | Pattern B · saving only |
| btnCancel AC-10 | Secondary | `#btnCancel` | Secondary | same | leave if dirty |
| Toast OK/Fail | Banner | `#toastOk` `#toastFail` | `LinmToast` | Snackbar | **cấm** alert |
| DES-LEAVE | Modal | `#leave-modal` | LeaveConfirm | same | Must dirty |
| Entry | — | hub tile collect | reuse `tai-san` | reuse | **không** reimplement hub |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `#0C84C0` | brand primary tint |
| `--surface` `#F2F2F7` | page background |
| label 13 / field ≥16 / title 17 | Dynamic Type / M3 scale |
| field padding 8–16 | HIG 8pt · M3 4dp grid |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| appear catalogs | `GET init-data` + `asset-types` · bind Select |
| route search | `GET road-routes/search` · 0 → `--` |
| GPS preview / `?deny=1` | CoreLocation / Fused · deny on submit |
| add photo local | camera/gallery local URI · **không** invent media POST |
| onSubmit Pattern B | validate → banner · POST create `Source=manual` |
| toast code | `Đã tạo {code}` · replace hub |
| `?fail=1` | toastFail · **cấm** fake |
| cancel/back dirty | leave modal → hub |
| `?guest=1` | guest gate |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| init | `GET mobile-bff/api/v1/asset/road-assets/init-data` |
| types | `GET mobile-bff/api/v1/integration/asset-types` |
| routes | `GET mobile-bff/api/v1/integration/road-routes/search` |
| prefill opt | `GET mobile-bff/api/v1/patrol/sessions` |
| Create | `POST mobile-bff/api/v1/asset/road-assets` |
| Media | **GAP** local P1 |

**Cấm** invent path ngoài bảng · Excel · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| generatedAt | `2026-11-20T03:10:00.000Z` |
| contentHash | sha256:tstt-map-20261120a |
| analyHash | sha256:tstt-ch-20261119a |
| taskId | `task_25073dec` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
