# HTML → Native map — tai-san-ai

| | |
|--|--|
| feature | `tai-san-ai` |
| screen | `#sc-tai-san-ai` · `DES-MOB-TAI-SAN-AI` |
| proto iOS | `ui/prototype/ios/index.html` |
| proto Android | `ui/prototype/android/index.html` |
| taskId | `task_cadff34c` |
| updatedAt | `2026-11-20T05:25:00.000Z` |

## Zone → Kit

| Zone id | HTML | Kit iOS | Kit Android | Bind |
|---------|------|---------|-------------|------|
| AA-01 | `.nav` / `.top-bar` back | `LinmTopBar` back «Tài sản» | TopAppBar icon-back | nav hub |
| title | `.nav-title` | TopBar title | TopAppBar title | LOOKUP |
| AA-02 | `.section-label` | SectionLabel 13 | same | — |
| AA-03 | `.photo-row` + `.cam-btn` | PhotoRow + Camera | same | uploads → ImageUrl |
| AA-04 | `#gps` RO + retry | GPS row | same | Lat/Lng/Acc |
| AA-05 | `#route` search | SearchInput | same | RouteId |
| AA-06 | `#patrolTrip` | Text/Select | same | PatrolTripId opt |
| AA-07 | `#nearbyWarn` | Banner soft | same | nearby display |
| AA-08 | `#btnSend` | `LinmPrimaryButton` | same | POST detect |
| AA-09 | `#btnCancel` | Secondary | same | hub |
| errBanner | `#errBanner` | BannerDanger | same | string[] |
| toast | `#toast` | `LinmToast` | same | Code / err |
| guestGate | `#guestGate` | EmptyChrome | same | login |
| leave | `#leave-modal` | LeaveConfirm | Dialog | dirty |
| tabbar | `.tabbar` / `.nav` | `LinmTabBar` | NavigationBar | home |
| SCORE | — | **OUT detect** | **OUT detect** | HITL |

## Icon `#i-*` (dual cùng d=)

| id | Motif | SF | Material |
|----|-------|-----|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | chevron.left | ArrowBack |
| `#i-camera` | body + lens | camera | PhotoCamera |
| `#i-home` | house | house | Home |
| `#i-mappin` | pin | mappin | Place |
| `#i-warning` | triangle | exclamationmark.triangle | Warning |
| `#i-wrench` | wrench | wrench | Build |
| `#i-person` | person | person | Person |

## Query flags (proto only)

| Query | Effect |
|-------|--------|
| `?guest=1` | guestGate |
| `?attempt=1` | show errBanner Pattern B |
| `?gpspoor=1` | Acc>30 copy · submit banner |
| `?detecting=1` | CTA disabled |

**Cấm** mfeStdUrl · invent `#i-*` · Score% trên detect.

## Version meta

skillId=agent-design-mobile · skillVersion=2026.11.18.1 · generatedAt=2026-11-20T05:25:00.000Z
