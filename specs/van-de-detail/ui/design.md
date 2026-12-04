# Design — van-de-detail

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| title | [Mobile] Chi tiết sự cố |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| packKind | **`sheet`** (BY-URL · surface full `#INC-D` · `DES-MOB-INC-DETAIL` · **cấm** bottom-sheet chrome) |
| changeScope | `new_page` · native owner slug `/van-de/:id` · **≠** overwrite peer `incident-detail` |
| taskId | `task_31b5fa63` |
| priorPo | `po/requirement.md` **confirmed** · compact `handoff/po-compact.md` |
| priorDa | `_data-analy/van-de-detail-control-hint.md` + `van-de-detail-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:van-de-detail-control-hint-20261120` |
| realDataHash | `sha256:van-de-detail-real-data-20261120` |
| updatedAt | `2026-11-20T11:20:00.000Z` |

## § Delta Current vs New (`new_page`)

| ID | Current | New (Design DoD) | Surface |
|----|---------|------------------|---------|
| **GAP-MOB-VDD-NAV-01** | Web `/van-de/:id` · peer `incident-detail` | Native owner `van-de-detail` · dual + reviewUrl · chrome **Chi tiết sự cố** | `#INC-D` |
| **GAP-MOB-VDD-SCR-01** | Peer demo rows slim | Full inventory type/route/km/severity/GPS/discoverer/phone/when/checks/desc/result/photos | `#rows` · `#hero` |
| **GAP-MOB-VDD-DATA-01** | GET by id | Live bind · fail banner + Retry · **cấm** ship mock SSOT | `#loadError` |
| **GAP-MOB-VDD-CLOSE-01** | POST close + note | Textarea + Primary · toast · refresh · roleCaps | `#close.note` · `#detail.close` |
| **GAP-MOB-VDD-PEER-01** | Trao đổi / Ước lượng / Giao việc | nav-only peer CTAs · assign roleCaps | `#entry.chatIcon` · `#peer.estimate` · `#assignCta` |
| **GAP-MOB-VDD-MAP-01** | GPS → map focus | tap `#rowGps` → `van-de?view=map&focus=` · **cấm** map CRUD | `#rowGps` |
| **GAP-MOB-VDD-GPS-01** | HasGps · lat/lng | chip «Có định vị» / «Chưa có định vị» · **cấm** fake | `#gpsChip` |
| **GAP-MOB-VDD-DUAL-01** | Design pending | Dual iOS/Android proto + reviewUrl | dual — **closed** |
| Keep OUT | list/create/checklist/chat · Excel · PUT/DELETE · peer overwrite | **không** gộp | — |

## reviewUrl (dual — REQUIRED · đóng GAP-MOB-VDD-DUAL-01)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/ios/index.html` |
| iOS fail | same + `?fail=1` | `…/ios/index.html?fail=1` |
| iOS closed | same + `?closed=1` | `…/ios/index.html?closed=1` |
| iOS no GPS | same + `?nogps=1` | `…/ios/index.html?nogps=1` |
| iOS no caps | same + `?nocaps=1` | `…/ios/index.html?nocaps=1` |
| iOS 404 | same + `?404=1` | `…/ios/index.html?404=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/android/index.html` |
| Android fail | same + `?fail=1` | `…/android/index.html?fail=1` |
| Android closed | same + `?closed=1` | `…/android/index.html?closed=1` |
| Android no GPS | same + `?nogps=1` | `…/android/index.html?nogps=1` |
| Android no caps | same + `?nocaps=1` | `…/android/index.html?nocaps=1` |
| Android 404 | same + `?404=1` | `…/android/index.html?404=1` |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301. · **peerStdUrl:** N/A · **real_view_parity:** `v1`

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + label **Vấn đề** | icon-btn chevron only (parity OK) |
| Title | **Chi tiết sự cố** 17 | TopAppBar ~20 |
| Shell | Tab 5 · tab **`incident`** (Vấn đề) active | NavigationBar 5 · cùng index |
| pack tabs | **none** | same |
| Surface | **full screen** `#INC-D` · `DES-MOB-INC-DETAIL` | same |
| filter / export / toolbar | **none** | same |

## Flow (1 action)

1. Entry `van-de` card/icon · after `van-de-moi` → `/van-de/:id` · `#INC-D`
2. GET bind hero + rows + photos · fail → banner + Retry · 404 → empty + back
3. Peer: Trao đổi / Ước lượng / Giao việc (caps) — nav only
4. GPS tap → parent map focus · **cấm** fake coords
5. Close (+ optional note) → POST · toast · disable when closed

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-INC-DETAIL` | Owner `#INC-D` | push from van-de | same | `data-feature=van-de-detail` · `data-tab=incident` |
| Hero | `#hero` | code + badge | same | Code \|\| id short |
| Rows | `#rows` · `rowType`…`rowResult` | ListRow | same | conditional checks/desc/result |
| Photos | `#detail.photos` | Gallery RO | same | mediaIds · pins |
| Peer | `#entry.chatIcon` · `#peer.estimate` · `#assignCta` | PeerButton grid | same | assign roleCaps |
| Close | `#close.note` · `#detail.close` | Textarea + Primary | same | POST close · busy «Đang đóng…» |
| Error | `#loadError` | Banner + Retry | same | GET fail |
| Empty | `#empty404` | Empty | same | back list |
| Toast | close OK/fail | LinmToast | Snackbar | **cấm** system alert |

## SF ↔ Material icon

| `#i-*` | Motif | SF Symbol | Material |
|--------|-------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-chat` | bubble path | `bubble.left` | `Chat` |
| `#i-calc` | rect + keys | `plus.forwardslash.minus` | `Calculate` |
| `#i-briefcase` | case + handle | `briefcase` | `Work` |
| `#i-phone` | handset | `phone` | `Call` |
| `#i-mappin` | pin + circle r=2.2 | `mappin` | `Place` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual.

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| pageTitle | **Chi tiết sự cố** |
| Back (iOS) | **Vấn đề** |
| loading | Đang tải… |
| loadError | Không tải chi tiết. Thử lại. |
| empty404 | Không tìm thấy sự cố. |
| gpsOn | Có định vị |
| gpsOff | Chưa có định vị |
| btnChat | Trao đổi |
| btnEstimate | Ước lượng |
| btnAssign | Giao việc xử lý |
| closeNote | Ghi chú đóng (tuỳ chọn) |
| btnClose | Đóng sự cố |
| btnCloseBusy | Đang đóng… |
| toastCloseOk | Đã đóng sự cố |
| toastCloseFail | Không đóng được. Thử lại. |

## Proto query

| Query | State |
|-------|-------|
| (default) | open · SC-2401 · GPS on · caps on |
| `?fail=1` | GET fail banner |
| `?closed=1` | closed · disable close |
| `?nogps=1` | chip «Chưa có định vị» |
| `?nocaps=1` | assign disabled |
| `?404=1` | empty 404 |

## design_confirm

| Field | Value |
|-------|-------|
| decision | **approve** |
| reason | autoApprove=ON · dual proto + reviewUrl · inventory khớp control-hint · GAP-MOB-VDD-DUAL-01 closed |
| kit_missing | none (reuse LargeTitle · ListRow · Badge · Gallery · PeerButton · Textarea · Primary · Banner) |
| next | `/agent-sa-mobile` · e2e queued QA |

## Cấm

- invent `api/v1/van-de*` · ERP.* · mfeStdUrl · fake lat/lng  
- Excel/export toolbar · PUT/DELETE · map CRUD · gộp list/create/checklist/chat  
- overwrite peer `incident-detail` · re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:20:00.000Z |
| contentHash | sha256:van-de-detail-control-hint-20261120 |
| taskId | task_31b5fa63 |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
