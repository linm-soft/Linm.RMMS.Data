# Demo parity — trang-chu (`/review-demo-design-mobile`)

| | |
|--|--|
| feature | `trang-chu` |
| packKind | `hub` |
| sources | control-hint + PO + dual prototype (hash skip · **cấm** re-scan DEM) |
| ios | `ui/prototype/ios/index.html` |
| android | `ui/prototype/android/index.html` |
| at | `2026-11-18T11:57:03.000Z` |
| verdict | **PASS** · Must open = 0 |

## Must checks

| Check | iOS | Android | Result |
|-------|-----|---------|--------|
| Zones `HM-00`…`HM-06` · `LAY-SUP` · `#sc-faq` / privacy | yes | yes | PASS |
| Copy VN (toast sibling · signal 4 hạng · guest/staff) | yes | yes | PASS |
| Icons metaphor dual (camera/cube/mappin/wrench…) | yes | yes | PASS |
| Type label/tab ≥13 · FAQ field ≥16 | 13/16 | 13/16 | PASS |
| Tab 5 · Trang Chủ selected · ẩn guest · no invent | yes | yes | PASS |
| No «Có mạng» / Gói watermark / device title | yes | yes | PASS |
| Board prefix `ios/` · `android/` | yes | yes | PASS |
| Guest ≠ staff layout (mode switch outside frame) | yes | yes | PASS |
| peer `home` not overwritten | — | — | PASS |

## Should / notes

| Item | Note |
|------|------|
| Signal tap cycle | **cấm** product · proto không cycle hạng |
| Wallet live | proto sample title/count · Dev bind §B |
| roleCaps filter | Design full grid quan-ly · Dev ẩn theo enrich |

## Version meta

skillId=review-demo-design-mobile · skillVersion=2026.11.18.1 · status=PASS · versionGate=ok
