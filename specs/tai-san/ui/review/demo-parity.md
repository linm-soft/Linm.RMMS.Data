# Demo parity — tai-san (mobile hub)

| | |
|--|--|
| feature | `tai-san` |
| packKind | `hub` |
| status | **PASS** · Must **closed** |
| real_view_parity | `v1` |
| hashSkip | **yes** · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**) |
| web SSOT | `AssetHubPage.tsx` zones `AH-02`…`AH-07` |
| prototype | `ui/prototype/ios|android/index.html` `#sc-tai-san` |
| taskId | `task_dbab16ca` |
| at | `2026-11-19T13:20:00.000Z` |

## Must (closed)

| ID | Check | Result |
|----|-------|--------|
| M-01 | Dual board `ios/` · `android/` (`GAP-MOB-DES-PFX-01`) | PASS |
| M-02 | Zones AH-02…AH-07 + guestGate parity web | PASS |
| M-03 | walletTitle Live first route / `—` (GAP-F-TS-01) | PASS |
| M-04 | walletSub Live totalCount · **cấm** «32» (GAP-F-TS-02) | PASS |
| M-05 | 5 tiles toast VN · rowGis nav ban-do | PASS |
| M-06 | AH-07 ẩn empty · Draft sample OK | PASS |
| M-07 | Guest no GET · toast **cấm** alert | PASS |
| M-08 | **cấm** FAB / FilterBar / export / CRUD hub | PASS |
| M-09 | peerStdUrl — · **cấm** mfeStdUrl | PASS |
| M-10 | kit dual map · kit_missing N/A | PASS |

## Should

| ID | Note | Result |
|----|------|--------|
| S-01 | Frame iOS 390×844 · Android 412×915 | PASS |
| S-02 | Shell tab giữ · tabs:none in-page | PASS |

## Cấm re-open

Re-scan DemoRoot / invent asset-hub API / overwrite `asset-hub` / gộp `cuc-tai-san` → **GAP-DES-DEMO-RESCAN-01** / OUT.
