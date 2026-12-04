# PO — Requirement — toi-thiet-bi

> Status: **confirmed** · autoApprove=ON · task `task_76e468b5` · `/agent-po-mobile`  
> changeScope=`new_page` · packKind=`list` · lane=`mobile` · **cấm** mfeStdUrl · **cấm** ERP.*

| | |
|--|--|
| Feature | `toi-thiet-bi` |
| Title | [Mobile] Thiết bị đăng nhập — list sessions |
| Role | `po` |
| changeScope | `new_page` (native greenfield · web `MyDevicesPage` SSOT) |
| packKind | `list` (confirm analy · **cấm** typed CRUD / Kind A–G) |
| formPattern | N/A (list + revoke confirm only) |
| Pattern | Full-screen list · LargeTitle · scroll cards |
| thisAction | **List thiết bị** only · 1 action = 1 feature · revoke + confirm |
| parent | `toi` `#meDevices` — **không** gộp shell |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role này |
| analyHash | `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a` (hash skip · **cấm** re-scan demo) |

**Cấm:** invent devices RMMS API · wire revoke-all UI · ipAddress row UI · gộp shell `toi` / siblings · `mfeStdUrl` · ERP.* · raw `UIAlert`/`AlertDialog` · mock sessions SSOT · re-scan demo (`GAP-PO-DEMO-RESCAN-01`).

## Mục tiêu

Màn **Thiết bị đăng nhập** (`/toi/thiet-bi`) trên iOS + Android: GET sessions thật qua Mobile.Bff, hiển thị card phiên, đăng xuất thiết bị (confirm → POST revoke). Revoke **current** → reuse `login-logout` clear local + nav home. Persona: user đã đăng nhập từ tab **Tôi**.

## DoD / KPI

| ID | Đo được |
|----|---------|
| DOD-01 | Mở list → GET `mobile-bff/api/v1/auth/sessions` (Bearer + `X-Device-Id`) · **cấm** mock SSOT |
| DOD-02 | Empty `[]` → empty copy · **không** fake rows |
| DOD-03 | Load fail → error copy/toast · **không** chặn back → `toi` |
| DOD-04 | Card: `label` (fallback «Thiết bị») · badge «Thiết bị này» nếu `isCurrent` · `signedInAt` / `lastSeenAt` `dd/MM/yyyy HH:mm` · invalid → `—` |
| DOD-05 | Tap **Đăng xuất thiết bị** → kit Confirm → POST `auth/sessions/{deviceId}/revoke` · busy disable per row |
| DOD-06 | Revoke OK **other** → toast «Đã đăng xuất thiết bị» · refresh GET |
| DOD-07 | Revoke OK **current** → toast · clear local auth (`reuse=login-logout`) · nav home |
| DOD-08 | Revoke fail → «Không đăng xuất được thiết bị.» · giữ list |
| DOD-09 | Dual iOS+Android zone `ME-DEVICES` · **cấm** ipAddress / revoke-all UI · typography label≥13 · field≥16 |

## Context / Demo inventory

| ID | Path | Loại | Notes |
|----|------|------|-------|
| CTX-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-thiet-bi.md` | feature CTX | P0 · từ analy |
| DEM-01 | **N/A** · zone web `ME-DEVICES` | web MyDevicesPage | packKind=list · hash skip · **cấm** crawl DemoRoot |
| CH-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-control-hint.md` | controlHint | status=done · contentHash khớp |
| RD-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-real-data.md` | real-data §A+§B | PASS |
| AT-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-action-tree.md` | action-tree | 1 list · revoke · reuse logout |
| BFF-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-bff-endpoints.md` | BFF | AuthSessionsController |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/MyDevicesPage.tsx` | web SSOT | cite only |
| MAP-01 | `docs/html-to-native-map.md` | kit map | LargeTitle / ListRow / Badge / Confirm / Toast |

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `ME-DEVICES` | 1 surface scroll |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter/search |
| — | Toolbar export | `export: none` | **cấm** invent |

## § Screens (this feature only)

### S-TTB-01 — List `ME-DEVICES`

| Zone | Controls | Behavior |
|------|----------|----------|
| Nav | LargeTitle «Thiết bị đăng nhập» · back | → parent `toi` |
| Hint | `devicesHint` Text meta | Native adapt · **cấm** browser-only copy |
| States | loading / empty / error | «Đang tải…» / empty / fail load · **không** mock |
| List | cards `data-field=device` | `label` · `isCurrent` badge · datetime rows |
| Action | `deviceLogout` danger + Confirm | POST revoke · busy per `deviceId` |
| Feedback | toastOk / revoke fail | `LinmToast` · **cấm** raw alert |

**Cấm trên S-TTB-01:** shell `#meRoot` · siblings `/toi/gop-y|ly-trinh|doi-mat-khau|cap-nhat` · filter/search/export · ipAddress · revoke-all · invent CRUD form.

## Inventory → controlHint (cite analy)

| id | label | controlHint | AC owner |
|----|-------|-------------|----------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | **toi-thiet-bi** |
| devicesHint | Mỗi thiết bị… | Text meta | **toi-thiet-bi** · GAP-F-TTB-01 adapt |
| devicesLoading | Đang tải… | Text meta | **toi-thiet-bi** |
| devicesError | Không tải được… | Text error / toast | **toi-thiet-bi** |
| devicesEmpty | Chưa có thiết bị… | Empty state | **toi-thiet-bi** |
| device.label | (live) / Thiết bị | Text / row title | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | `dd/MM/yyyy HH:mm` |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button danger + Confirm | POST revoke |
| confirmRevoke | Đăng xuất thiết bị này? | Confirm kit | **cấm** raw alert |
| toastOk | Đã đăng xuất thiết bị | Toast | after revoke OK |
| ipAddress / revokeAll | — | **OUT** | **cấm** UI |

## § Grid AC

**N/A** — packKind=`list` RO + revoke · **không** Kind B toolbar/config grid.

## § Report AC

**N/A**

## § Leave

**N/A** — không dirty form (confirm revoke = intentional write, không leave-guard).

## § Device AC

| Case | Expected |
|------|----------|
| Offline / GET fail | Error copy/toast · back vẫn được · **không** fake rows · **không** native alert |
| GPS deny | N/A (GPS=no) |
| Leave dirty | N/A |
| Token | Keychain / Encrypted · Bearer + stamp `X-Device-Id` |
| Dual parity | zone `ME-DEVICES` · VN copy khớp web (adapt thiết bị) · kit Confirm/Toast |
| Type size | label/tab ≥13 · field ≥16 |
| Current revoke | clear local (`reuse=login-logout`) · nav home |
| Push / camera / biometric | N/A |

## API (this slug)

| Call | Role |
|------|------|
| `GET mobile-bff/api/v1/auth/sessions` | List cards |
| `POST mobile-bff/api/v1/auth/sessions/{deviceId}/revoke` | Revoke · body `{}` |
| `POST …/revoke-all` | **OUT** UI (**GAP-F-TTB-02**) |
| Logout clear | **không** POST mới — `reuse=login-logout` khi revoke current |

real-data §A/B: **PASS** · map: none · progress: session lifecycle (loading→ready/empty/error→confirming→revoking→revoked-*).

## Action tree (1 action = 1 feature)

```
toi  ← parent · back only · không implement
└── toi-thiet-bi  ← this turn · list ME-DEVICES
    ├── back → toi
    ├── refresh list (GET · in-page)
    └── revoke-device (confirm → POST)
        └── if isCurrent → reuse login-logout
```

**Không enqueue:** revoke-all · siblings · CRUD form (`GAP-MOB-ACT-01/02/07`).

## Open questions

**none** · revoke-all / ipAddress UI = OUT by design.

## Assign

| Field | Value |
|-------|-------|
| next | `/gen-mobile-design` / Design mobile |
| after Design | `/agent-sa-mobile` |
| after TL | `devSlash` = `/agent-dev-ios` + `/agent-dev-android` |
| QA | `/agent-qa*` · e2eQa ON (queued) |

## Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `toi-thiet-bi` / **list** |
| phase_from / phase_to | `po` **confirmed** → `design` |
| STATUS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM=N/A zone `ME-DEVICES` · DI=N/A |
| controlHint / UNCLEAR | CH-01 · UNCLEAR **none** |
| real-data | RD-01 §A+§B PASS |
| Screens / Pattern / Leave | S-TTB-01 Full list · Leave N/A · Grid/Report AC N/A |
| peerStdUrl / reviewUrl | peerStdUrl= — (**cấm** mfeStdUrl) · reviewUrl= (Design ghi sau prototype) |
| APIs | GET sessions · POST revoke · current→reuse logout |
| Open questions | none |
| Next AskQuestion | `design_confirm` (autoApprove=ON → tự confirm khi DoR Design PASS) |
| compact | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/po-compact.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:17:30.000Z |
| versionGate | ok |
| contentHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| status | confirmed |
| taskId | task_76e468b5 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
