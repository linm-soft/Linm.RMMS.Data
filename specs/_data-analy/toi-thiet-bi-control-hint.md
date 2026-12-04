# Control hint — toi-thiet-bi (list · `/toi/thiet-bi`)

| | |
|---|---|
| feature | `toi-thiet-bi` |
| kind | `list` |
| packKind đề xuất | `list` (device sessions · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `MyDevicesPage` SSOT) |
| demo | **N/A** · zone web `ME-DEVICES` |
| ctx | `docs/context/features/toi-thiet-bi.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/MyDevicesPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/thiet-bi` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `MyDevicesPage` · `GET /auth/sessions` · `POST /auth/sessions/{deviceId}/revoke` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T07:13:35.000Z` |
| thisAction | **List thiết bị** only · revoke + confirm · current → reuse logout |
| taskId | `task_337b2388` |
| parent | `toi` `#meDevices` — **không** gộp shell |

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-thiet-bi-bff-endpoints.md`](toi-thiet-bi-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-thiet-bi-real-data.md`](toi-thiet-bi-real-data.md) | 6b bind §A–§F |
| [`toi-thiet-bi-action-tree.md`](toi-thiet-bi-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `ME-DEVICES` | 1 surface scroll |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter/search |
| — | Toolbar export | `export: none` | **cấm** invent export |

## UI control — như thế nào

Màn `ME-DEVICES` = hint + list card phiên + danger revoke + confirm. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Thiết bị đăng nhập» |
| devicesHint | Text meta | body / caption | adapt copy thiết bị |
| devicesLoading | Text meta | loading | «Đang tải…» |
| devicesError | Text error | error / toast | fail load |
| devicesEmpty | Text empty | empty state | empty copy |
| device.label | Text / row title | `LinmListRow` title hoặc card title | fallback «Thiết bị» |
| device.isCurrent | Badge / meta | `LinmBadge` / caption | «Thiết bị này» |
| device.signedInAt | Text display | secondary | format `dd/MM/yyyy HH:mm` |
| device.lastSeenAt | Text display | secondary | format như trên |
| deviceLogout | Button danger | danger text/button kit | Confirm trước POST |
| confirmRevoke | Confirm | kit confirm (PhoneFrameConfirm map) | **cấm** raw UIAlert |
| toastOk | Toast | `LinmToast` | «Đã đăng xuất thiết bị» |
| back | Nav back | system / LargeTitle back | → parent `toi` |

## Fields (`ME-DEVICES` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | * | shell title | — |
| devicesHint | Mỗi thiết bị… là một phiên | Text meta | * | static | **GAP-F-TTB-01** adapt từ web browser |
| deviceId | (key) | Hidden | * | API | list key · path revoke |
| label | (live) / Thiết bị | Text | * | GET sessions | empty → «Thiết bị» |
| isCurrent | Thiết bị này | Badge/meta | | GET | ẩn nếu false |
| signedInAt | Đăng nhập | Text datetime | * | GET | `—` nếu invalid |
| lastSeenAt | Dùng gần nhất | Text datetime | * | GET | `—` nếu invalid |
| deviceLogout | Đăng xuất thiết bị | Button danger + Confirm | * | POST revoke | busy per `deviceId` |
| ipAddress | — | **OUT** | | DTO only | **cấm** UI (**GAP-F-TTB-04**) |
| revokeAll | — | **OUT** | | BFF only | **cấm** UI (**GAP-F-TTB-02**) |

## Không có trên slug `toi-thiet-bi` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell `#meRoot` / profile / logout shell | parent `toi` / `login-logout` |
| `/toi/gop-y` · `/toi/ly-trinh` · `/toi/doi-mat-khau` · `/toi/cap-nhat` | sibling |
| Filter / search / export / CRUD form | web **không** · pack list RO + revoke only |
| POST `auth/sessions/revoke-all` UI | BFF gap · web không wire |
| Invent RMMS `devices` API | **cấm** |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`.

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.root` section | list page | LargeTitle + scroll |
| `.meta` hint/empty/loading | caption | body text |
| `.error` | error | error text / toast |
| `.card` `data-field=device` | `.list` / `.rich-card` | `LinmListRow` hoặc card list |
| `.title` | row title | title |
| `.btnDanger` | danger action | danger button / row trailing |
| `PhoneFrameConfirm` | confirm | kit confirm |
| toast success | toast | `LinmToast` |

## Tech factors

| Factor | List `toi-thiet-bi` | Note |
|--------|---------------------|------|
| GPS | no | — |
| camera | no | — |
| offline | fail → error copy | **không** fake rows |
| map | no | — |
| biometric | no | — |
| push | no | — |
| token | Keychain / Encrypted | Bearer + `X-Device-Id` native |
| device id | native store | stamp `X-Device-Id` như web `browserDeviceId` |

## Hành vi (không `alert`)

| Case | UI |
|------|----|
| Load OK | Render cards · current badge |
| Load empty | Empty copy · **không** mock |
| Load fail | Error meta / toast · **không** chặn back |
| Tap Đăng xuất thiết bị | Confirm → POST revoke |
| Revoke OK other | Toast · refresh GET list |
| Revoke OK current | Toast · clear local auth (**reuse** logout) · nav home |
| Revoke fail | Error «Không đăng xuất được thiết bị.» · giữ list |
| Busy | Disable nút row đang revoke |

## UNCLEAR

**none** — URL-MAP + BFF `AuthSessionsController` + web live khớp.

## Cấm

- Invent path / mock sessions SSOT  
- Wire revoke-all / ipAddress UI  
- Gộp shell `toi` · `mfeStdUrl` · ERP.* · raw alert  

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi-thiet-bi` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| controlHint / UNCLEAR | file này · UNCLEAR **none** |
| Action tree | `toi-thiet-bi-action-tree.md` |
| BFF | `toi-thiet-bi-bff-endpoints.md` |
| Real-data | `toi-thiet-bi-real-data.md` |
| Next | `/agent-po-mobile` · AC 1 list `ME-DEVICES` |
| autoApprove | ON · full_pipeline `task_337b2388` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:13:35.000Z |
| versionGate | ok |
| contentHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| webCommit | 671e89ff448311facba40f0e5c4a4d95d91506eb |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
