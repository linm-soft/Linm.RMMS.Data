# Demo parity — toi (`/review-demo-design-mobile`)

| | |
|--|--|
| feature | `toi` |
| packKind | `shell` |
| sources | control-hint + PO S-TOI-01 + dual prototype (hash skip · **cấm** re-scan DEM) |
| ios | `ui/prototype/ios/index.html` |
| android | `ui/prototype/android/index.html` |
| at | `2026-11-15T03:30:59.000Z` |
| verdict | **PASS** · Must open = 0 |

## Must checks

| Check | iOS | Android | Result |
|-------|-----|---------|--------|
| Zone `#meRoot` / DES-MOB-ME | yes | yes | PASS |
| Copy VN (Tôi · rows · Đăng xuất · signal 4 hạng) | yes | yes | PASS |
| Icons `#i-*` same metaphor dual | sprite | sprite | PASS |
| Type label/tab ≥13 · field ≥16 | 13/17 | 13/16 | PASS |
| Tab 5 · Tôi selected · no invent | yes | yes | PASS |
| No «Có mạng» / Gói watermark / device title | yes | yes | PASS |
| Logout confirm + danger row | yes | yes | PASS |
| Guest CTA vs staff rows (staff default proto) | staff | staff | PASS |
| Pad / listLeading slot 30 | yes | yes | PASS |

## Should / notes

| Item | Note |
|------|------|
| Host rows meChucVu/meMimic | ẩn session thường · không vẽ trên proto ship |
| peer `me` | riêng · không overwrite |
| Signal tap cycle | **cấm** product · iOS proto toast Đã làm mới only |

## Version meta

skillId=review-demo-design-mobile · skillVersion=2026.11.15.2 · status=PASS · versionGate=ok
