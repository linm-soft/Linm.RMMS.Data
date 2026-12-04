# HTML → Native map — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| packKind | `sheet` |
| prototypes | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| status | **PASS** |
| updatedAt | `2026-11-20T07:55:00.000Z` |

## Zone map

| HTML id / DES | iOS | Android | Bind |
|---------------|-----|---------|------|
| `#INC-N` · `DES-MOB-INC-FORM` | `VanDeMoiCreateView` / push | same Compose | route `/van-de/moi` |
| `#sc-pick` | pick host · title Chọn loại tài sản | same | GET `integration/asset-types` |
| `#identifyKnown` / `#identifyUnknown` | Radio | same | local UNIDENTIFIED |
| `#assetSearch` | UISearchTextField | OutlinedTextField | debounce search |
| `#assetGrid` | collection grid | LazyVerticalGrid | AssetType cards |
| `#btnContinueUnk` | Primary | same | → form unknown |
| `#sc-form` | form ScrollView · title Ghi sự cố | same | |
| `#validationBanner` | Banner | same | Pattern B |
| `#assetCard` | WalletCard + Đổi | same | → pick |
| `#kindPills` · `DES-MOB-INC-KIND` | LinmKindPills | same | Create Kind |
| `#checklist` | TunnelCheck / chk-row | same | GET `incident/checklist` |
| `#photos` / `#addPhoto` | PhotoRow + `#i-camera` | same | → `#INC-CAP` / `anh-vi-tri` · MediaIds |
| `#INC-CAP` | sheet / sheet detents | Material bottom sheet | Capture + pin · Hủy/Lưu |
| `#chainage` | RouteChainageField | same | RouteName · Km + GIS |
| `#sessionStamp` | ListRow RO | same | GET `patrol/sessions` live-only |
| `#assignee` | Text RO | same | profile actor |
| `#gpsLock` | GpsBar | same | Device GPS · HasGps |
| `#severity` | Select / picker | same | Severity · default medium |
| `#description` | Textarea | same | Description |
| `#resolvedOnSite` / `#onSiteResult` | Checkbox + Text | same | ResolvedOnSite |
| `#btnCreate` | LinmPrimaryButton | same | POST `incident/incidents` · offline queue |
| `#gpsDeny` · `DES-MOB-GPS-DENY` | modal | Material dialog | chặn Create |
| `#leaveConfirm` | modal | same | dirty dismiss |
| Toast | LinmToast | Snackbar parity | OK / sessions / photo |

## Query → native states

| Query | Native |
|-------|--------|
| (default) | pick screen |
| `?screen=form` | form · sample asset |
| `?deny=1` | GPS deny modal |
| `?empty=1` | sessions empty stamp + toast |
| `?fail=1` | sessions fail toast |

## OUT (không map)

- invent `van-de` / `van-de-moi` API · ERP.* · mfeStdUrl · Tab mới · Excel export  
- overwrite `incident-create` · `phan-anh`  
- `itemsOrDemo` sessions  

## Version meta

| skillId | skillVersion |
|---------|--------------|
| agent-design-mobile | 2026.11.18.1 |
