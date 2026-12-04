# HTML → Native map — tai-san-ai-hitl

| | |
|--|--|
| feature | `tai-san-ai-hitl` |
| screen | `#sc-tai-san-ai-hitl` · `DES-MOB-TSAIH` |
| proto iOS | `ui/prototype/ios/index.html` |
| proto Android | `ui/prototype/android/index.html` |
| taskId | `task_51c9a476` |
| updatedAt | `2026-11-20T00:40:00.000Z` |

## Zone → Kit

| Zone id | HTML | Kit iOS | Kit Android | Bind |
|---------|------|---------|-------------|------|
| AA-10 | `.nav-bar` / `.top-bar` back | `LinmTopBar` back «Tài sản» | TopAppBar icon-back | leave → hub |
| title | `.nav-title` | TopBar title | TopAppBar title | LOOKUP hitl |
| imgRo | `#imgRo` | UIImageView RO | ImageView RO | ImageUrl opt |
| AA-11 class | `#rowClass` | `LinmListRow` RO | same | AssetClass |
| AA-11 route | `#rowRoute` | `LinmListRow` RO | same | RouteLabel\|Id |
| AA-11 km | `#rowKm` | `LinmListRow` RO | same | SectionId |
| AA-11 score | `#rowScore` + `.pill` | ListRow + pill | same | Score% SHOW |
| AA-12 | `#pinMap` + pin | **MapKit** MKMapView | **GMaps** MapView | Lat/Lng local |
| pinHint | `#pinHint` | Caption 13 | same | dirty leave |
| AA-13 | `#btnConfirm` | `LinmPrimaryButton` | same | POST confirm |
| AA-14 | `#btnDismiss` | DangerButton | same | POST dismiss |
| toast | `#toast` | `LinmToast` | same | ok / err |
| guestGate | `#guestGate` | EmptyChrome | same | login |
| emptyDraft | `#emptyDraft` | Empty + retry | same | reload GET |
| loading | `#loading` | indicator | same | GET |
| leave | `#leave-modal` | LeaveConfirm | Dialog | dirty pin |
| tabbar | `.tabbar` / `.nav` | `LinmTabBar` | NavigationBar | home |

## Icon `#i-*` (dual cùng d=)

| id | Motif | SF | Material |
|----|-------|-----|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | chevron.left | ArrowBack |
| `#i-mappin` | pin body | mappin | Place |
| `#i-home` | house | house | Home |
| `#i-warning` | triangle | exclamationmark.triangle | Warning |
| `#i-wrench` | wrench | wrench | Build |
| `#i-person` | person | person | Person |

## Query flags (proto only)

| Query | Effect |
|-------|--------|
| `?guest=1` | guestGate |
| `?missing=1` | emptyDraft |
| `?busy=1` | both CTA disabled |
| `?dirty=1` | pin offset · leave dirty |
| `?score=N` | pill override (proto) |
| `?loading=1` | loading chrome |

**Cấm** mfeStdUrl · invent `#i-*` · invent map write API · score gate CTA.

## Version meta

skillId=agent-design-mobile · skillVersion=2026.11.18.1 · generatedAt=2026-11-20T00:40:00.000Z
