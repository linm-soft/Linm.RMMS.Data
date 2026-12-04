# HTML → native map — web-rmms-role-gate

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| packKind | `shell` |
| sources | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| status | `done` |
| writtenAt | `2026-11-18T13:10:00.000Z` |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |

> Demo HTML = zone + copy SSOT. Native = SwiftUI / Compose · **cấm** WebView bọc HTML · **cấm** clone px CSS.

## Map rows

| id | HTML / CSS | Token / hành vi | SwiftUI | Compose | note |
|----|------------|-----------------|---------|---------|------|
| A-frame | `.phone` max 430 | phoneFrame | root maxWidth | same | RG-00 |
| A-topbar | `.topbar` gradient `#086A9A`→`#0C84C0` | brand header | Navigation bar tint | TopAppBar container | dual chrome OK |
| A-title | `.topbar .title` 17 | navTitle | `.navigationTitle` | title Medium | |
| B-card | `.card` radius 16/12 | surface card | RoundedRectangle | Card | iOS 16 · Android 12 |
| B-label | `.label` 13 muted | labelText | caption | labelSmall | **GAP-TYP-01** |
| B-value | `.value` ≥16 | fieldText | body | bodyLarge | |
| B-chip | `.chip` / `.chip.ql` | Chip RO | Capsule/Chip | AssistChip RO | package / job |
| B-flag | `.flag.on/.off` + `.dot` | Flag RO | HStack circle+Text | same | roleCaps |
| B-tile | `#homeGrid .tile` gated `data-cap` | Nav gated | peer HomeTile | same | hide !cap |
| B-quick | `.quick .q` · `#hubNt` hidden | quick gated | peer Quick | same | AC-RG-09 |
| B-tab | `.tabs .tab` 13 · `.on` primary | Tab gated | `LinmTabBar` | same | shared_kit |
| B-btn-primary | `#btnAssign` `.btn-primary` 44 | CTA gated qlHat | Button | FilledButton | hide !qlHat |
| B-toast | `#denyToast` | toast deny | `LinmToast` | same | **cấm** alert |
| B-sheet | `#assignSheet` fields | assign peer | sheet | ModalBottomSheet | LeaveConfirm dirty |
| B-search | `input[type=search]` 44 | SearchInput | searchable field | same | users/org |
| B-select | `#hangMuc` select | Dropdown | Picker | ExposedDropdown | due hint |
| B-due | `#dueAt` datetime-local | DateTime | DatePicker | same | TT41 · editable |
| B-note | `textarea` | Text | TextEditor | same | |
| B-passfail | `#btnPass` `#btnFail` | Button gated tuanKiem | Buttons | same | |
| B-sla | `#slaChip` | Chip RO | Chip | same | no money |
| B-nt-link | `#ntLink` | Link RO | NavigationLink | same | |
| B-nt-assign | `#btnNtAssign` hidden | — | **omit** | **omit** | **cấm** hiện |

## Bind cite (real-data §B)

| uiField | GET / write |
|---------|-------------|
| profile.* / roleCaps.* | `GET mobile-bff/api/v1/auth/profile` enrich |
| seed.packageHint | `GET/PUT integration/job-titles` |
| incident / assign / finding | peer APIs · **cấm** invent `role-gate/*` |

## Version meta

`skillId=html-to-native-design` · `skillVersion=2026.11.15.2` · `status=done`
