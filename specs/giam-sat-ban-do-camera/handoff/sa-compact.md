# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:19:23.000Z
taskId: task_a41c0cb8
priorTaskId: task_9e77d03f
autoApprove: ON
solution_confirm: approve
formPattern: N/A (Map + sheet + live · FormMode none)
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
bffContentHash: sha256:cameras-gis-tiles-live-20261119

## Decisions
- changeScope: new_page · map+live RO · **cấm** typed CRUD / invent API / ERP / WebView / mfeStdUrl / wall / patrol / hardcode pins
- stack: dual native MapLibre · BFF `mobile-bff/api/v1` proxy + GisTiles · BE WebService Camera+Gis
- FormMode: none · Step 4b / migration: **N/A**
- LIVE-01 · COORD-01 → Dev (không chặn SA DoR)
- peer: ≠ gis-camera-map wall · ≠ giam-sat-ban-do patrol · reuse cameras+clip only

## Inventory (slim)
| id | controlHint | bind |
|----|-------------|------|
| mapHost | Map | gis/tiles MVT · R1 |
| overlayPins | MapPin | GET cameras (+ geojson) |
| baseStd/Sat | Chip | tiles layer · cấm OSM.org |
| locateMe | Chip | GPS · hide when slide |
| searchHint · camRow · btnMore | Search/List/Button | cameras search pageSize=200 |
| livePane · hit* | VideoPlayer/Text | live start/heartbeat/stop |
| guestMsg · btnLogin | Empty/Button | dang-nhap |
| emptySheet · toastErr | Empty/Toast | map mở · Fit VN |

## Screens / zones (ids only)
- GSCAM-00..09 · DES-MOB-GSCAM
- route `/giam-sat/ban-do-camera` · SuperviseCameraMapPage
- peerStdUrl= — · demo=N/A · **cấm** mfeStdUrl
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / bind (ids only)
- GET `cameras` · `gis/tiles/{layer}/{z}/{x}/{y}.pbf` · optional `gis/geojson/cameras`
- POST `cameras/{id}/live/start|heartbeat|stop`
- OUT: invent path · CRUD · wall events · patrol · ERP.*
- OMS: R1–R11 · offline tiles best-effort

## UNCLEAR
- none blocking SA DoR
- LIVE-01 · COORD-01 → Dev

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-camera-bff-endpoints.md
- design compact: …/handoff/design-compact.md
- STATUS: …/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | task dual native · LIVE-01 · COORD-01 · R1–R11 |
| Dev | implement iOS+Android · **cấm** invent |
| QA | after Dev · e2e queued |

## Cấm
- ERP.* · Step 4b · e2e/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat-ban-do-camera taskId=task_a41c0cb8 -->
