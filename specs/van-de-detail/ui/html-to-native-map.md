# HTML → Native map — van-de-detail

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| packKind | `sheet` |
| prototypes | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| status | **PASS** |
| updatedAt | `2026-11-20T11:20:00.000Z` |

## Zone map

| HTML id / DES | iOS | Android | Bind |
|---------------|-----|---------|------|
| `#INC-D` · `DES-MOB-INC-DETAIL` | `VanDeDetailView` / push | Compose screen | route `/van-de/:id` |
| `#pageTitle` | LargeTitle «Chi tiết sự cố» | TopAppBar | chrome owner |
| `#hero` · `#code` · `#statusBadge` | hero Text + Badge | same | GET `Code` · `Status` |
| `#rowType`…`#rowResult` | ListRow stack | same | IncidentDto fields |
| `#rowGps` · `#gpsChip` | ListRow + chip | same | HasGps · Lat/Lng · map-focus |
| `#rowPhone` | tel link | same | `ReporterPhone` |
| `#detail.photos` · `#photos` | Gallery RO | same | MediaIds · Pins · files/{id}/object |
| `#entry.chatIcon` | PeerButton | same | nav `van-de-trao-doi` |
| `#peer.estimate` | PeerButton | same | nav `uoc-luong` |
| `#assignCta` | PeerButton + caps | same | nav `cong-viec?mode=assign` |
| `#close.note` | Textarea | OutlinedTextField | CloseIncidentRequest.Note |
| `#detail.close` | LinmPrimaryButton | same | POST `…/close` |
| `#loadError` | Banner + Retry | same | GET fail |
| `#empty404` | Empty | same | 404 → back van-de |
| Toast / Snackbar | LinmToast | Snackbar | close OK/fail |

## Query → native states

| Query | Native |
|-------|--------|
| (default) | open detail · live GET |
| `?fail=1` | GET fail banner + Retry |
| `?closed=1` | status closed · disable close |
| `?nogps=1` | chip «Chưa có định vị» |
| `?nocaps=1` | assign CTA disabled |
| `?404=1` | empty not-found |

## OUT (không map)

- invent `van-de` / `van-de-detail` API · ERP.* · mfeStdUrl · Tab mới · Excel export  
- overwrite `incident-detail` · assign POST trên detail · map CRUD · fake GPS  
- list/create/checklist/chat forms  

## Version meta

| skillId | skillVersion |
|---------|--------------|
| agent-design-mobile | 2026.11.18.1 |
