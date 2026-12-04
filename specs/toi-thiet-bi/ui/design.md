# Design — toi-thiet-bi (mobile list)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_24371b0f`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-thiet-bi` |
| Title | [Mobile] Thiết bị đăng nhập |
| Role | `design` |
| thisAction | List sessions `ME-DEVICES` · revoke + confirm · current → reuse logout |
| parent | `toi` `#meDevices` · back only · **không** gộp shell |
| kit_missing_confirm | **implement_kit** · `LinmCard` / `LinmListRow` · `LinmBadge` · confirm kit · `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `MyDevicesPage` zone `ME-DEVICES` |
| formPattern | N/A (list + revoke confirm) |
| analyHash | `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a` |
| updatedAt | `2026-11-19T07:35:00.000Z` |
| taskId | `task_24371b0f` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-thiet-bi.md` |
| DEM | **N/A** · zone web `ME-DEVICES` (hash skip) |
| CH | `_data-analy/toi-thiet-bi-control-hint.md` |
| RD | `_data-analy/toi-thiet-bi-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · S-TTB-01 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll list · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Thiết bị đăng nhập» + system back · **không** TabBar trên slug này |
| Action this slug | GET `auth/sessions` · POST revoke · confirm kit · toast |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-DEVICES` `ME-DEVICES` | Thiết bị đăng nhập | list + revoke |
| `#devicesHint` | Hint meta | static |
| `#devicesList` `data-field=device` | Cards phiên | revoke |
| `#confirmRevoke` | Confirm | Huỷ / Đăng xuất |
| `#toastOk` | Toast | «Đã đăng xuất thiết bị» |

### IA lock

```
toi #meDevices → toi-thiet-bi / ME-DEVICES
  mount → GET auth/sessions
  ready → cards (label · badge current · signedInAt · lastSeenAt · Đăng xuất thiết bị)
  empty / error → copy · giữ back
  tap Đăng xuất → Confirm → POST revoke
    other OK → toast · refresh GET
    current OK → toast · clear auth (reuse login-logout) · nav home
  back → toi
```

**Cấm** invent filter/search/export · revoke-all UI · ipAddress row · gộp shell `toi` · raw alert · mock sessions SSOT.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Thiết bị đăng nhập | `LinmLargeTitle` / nav title | shell title |
| devicesHint | Mỗi thiết bị / cài đặt là một phiên đăng nhập. Bạn có thể đăng xuất phiên trên thiết bị khác. | Text meta / caption | **GAP-F-TTB-01** adapt · **cấm** browser-only |
| devicesLoading | Đang tải… | loading / caption | mount |
| devicesError | Không tải được danh sách thiết bị. | error / toast | fail GET · giữ back |
| devicesEmpty | Chưa có thiết bị. Đăng nhập lại để phiên hiện tại được ghi nhận. | EmptyChrome | GET [] · **không** mock |
| device.label | (live) / Thiết bị | card / row title | empty → «Thiết bị» |
| device.isCurrent | Thiết bị này | `LinmBadge` / caption | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | `dd/MM/yyyy HH:mm` · invalid → `—` |
| device.lastSeenAt | Dùng gần nhất | Text datetime | như trên |
| deviceLogout | Đăng xuất thiết bị | danger text/button | Confirm trước POST · busy per deviceId |
| confirmRevoke | Đăng xuất thiết bị này? | confirm kit | + label thiết bị · **cấm** raw alert |
| toastOk | Đã đăng xuất thiết bị | `LinmToast` | after OK |
| back | ← | system back | → `toi` |
| ipAddress / revokeAll | — | **OUT** | **cấm** UI |

## 4. States

| State | UI |
|-------|-----|
| loading | «Đang tải…» · **không** fake rows |
| ready | cards · current badge |
| empty | EmptyChrome copy |
| error | error meta / toast · back OK |
| confirming | kit confirm · Huỷ / Đăng xuất |
| revoking | disable nút row đang revoke |
| revoked-other | toast · refresh GET |
| revoked-current | toast · clear tokens · nav home |
| leave dirty | N/A |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| List zones | `ME-DEVICES` · `data-field=device` |
| Form zones | N/A |
| SSOT | control-hint · MyDevicesPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Thiết bị đăng nhập
[hint]       #devicesHint meta
[list]       #devicesList data-field=device · card × N
[card]       label · badge Thiết bị này (current) · Đăng nhập · Dùng gần nhất · Đăng xuất thiết bị
[confirm]    #confirmRevoke · Huỷ / Đăng xuất
[toast]      #toastOk Đã đăng xuất thiết bị
[OUT]        ipAddress · revoke-all · filter · export · TabBar
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card radius | 16 |
| type | ≥13 / 16 |

**kit_missing_confirm:** `implement_kit` — card list / `LinmListRow` · `LinmBadge` · confirm · `LinmToast` dual.

## 7. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual `ios/index.html` · `android/index.html` (**GAP-MOB-DES-PFX-01**) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:35:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
