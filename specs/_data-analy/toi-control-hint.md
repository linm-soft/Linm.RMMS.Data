# Control hint — toi (mobile shell · `/toi`)

| | |
|---|---|
| feature | `toi` |
| kind | `shell` |
| packKind đề xuất | `shell` (tab Tôi web-mobile · **cấm** Lin* list / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `MeTabPage` SSOT) |
| demo | **N/A** · zone web `#meRoot` `DES-MOB-ME` |
| ctx | `docs/context/features/toi.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsShell/MeTabPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `MeTabPage` · `GET /auth/profile` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-15T03:23:31.000Z` |
| thisAction | **Shell Tôi** only · children enqueue `pending_confirm` · logout `reuse=login-logout` |
| taskId | `task_d844c1dc` |
| peerP1 | `me` — **không** gộp / overwrite |

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors + § Tab |
| [`toi-bff-endpoints.md`](toi-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-real-data.md`](toi-real-data.md) | 6b bind §A–§F |
| [`toi-action-tree.md`](toi-action-tree.md) | 7 tree + share/reuse |

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Shell tab Tôi | chrome `shell-tabs` | **không** enqueue |
| — | In-page tabs | `tabs: none` | 1 surface scroll list |

## UI control — như thế nào

Màn `#meRoot` = hero + optional views grid + list rows (không form submit trên slug `toi`). Design kit dual · Dev **cấm** raw khi thiếu hàng map → `kit_missing_confirm`.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| orgSignal | Text display + SignalQuality | `LinmStatusCapsule` / `LinmNetSignalMark` | chrome pill |
| displayName | Text display / LargeTitle | `LinmLargeTitle` hoặc hero text | live `fullName` |
| activeView | Text display | chrome | local view label |
| loginCta | Button primary | `LinmPrimaryButton` | guest → `login` |
| views.* | Segment / tile select | Design kit tile | local `viewRole` |
| meChucVu | ListRow nav | `LinmListRow` | sibling `cau-hinh-chuc-vu` (LinmSoft only) |
| meMimic | ListRow nav | `LinmListRow` | sibling `web-rmms-role-gate` (host only) |
| meOffline | ListRow nav | `LinmListRow` `#i-sync` | sibling `luu-tru` |
| meSignal | SignalQuality | `LinmNetSignalMark` | chrome · **cấm** «Có mạng» |
| meNotify | ListRow nav + badge | `LinmListRow` `#i-bell` | sibling `thong-bao` |
| meFeedback | ListRow nav | `LinmListRow` `#i-info` | sibling `toi-gop-y` |
| meChainage | ListRow nav | `LinmListRow` `#i-mappin` | sibling `toi-ly-trinh` |
| meDevices | ListRow nav | `LinmListRow` `#i-list` | sibling `toi-thiet-bi` |
| mePassword | ListRow nav | `LinmListRow` `#i-gear` | sibling `toi-doi-mat-khau` |
| meInfo | ListRow nav | `LinmListRow` `#i-person` | sibling `toi-cap-nhat` |
| meLogout | ListRow danger + Confirm | `LinmListRow` + confirm kit | `reuse=login-logout` |
| tabbar | Tab | `LinmTabBar` | `shell-tabs` `shared_kit` |

## Fields (`#meRoot` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| orgSignal | companyId · tín hiệu | Text + SignalQuality | * | token `companyId` · OS net | Pill `#meProfile` |
| displayName | (live FullName / Khách) | Text display | * | GET `auth/profile` · guest copy | **cấm** hardcode mock prod |
| activeView | Tuần đường / … | Text display | | local viewRole | ẩn nếu không có |
| loginCta | Đăng nhập | Button primary | guest | `#meLoginCta` | Staff ẩn |
| views | Views | TileSelect | staff multi | `data-field=views` | ẩn nếu ≤1 choice |
| meChucVu | Cấu hình chức vụ | ListRow | LinmSoft | `#meChucVu` | **không** enqueue nếu session thường |
| meMimic | Mimic user | ListRow | host | `#meMimic` | Dev/host only |
| meOffline | Hàng đợi mất sóng | ListRow | * | `#meOffline` → `/luu-tru` | meta pending count · badge ẩn khi 0 |
| meSignal | Tín hiệu | SignalQuality | * | `#meSignal` | Tốt/TB/Yếu/Mất mạng |
| meNotify | Thông báo | ListRow | * | `#meNotify` → `/thong-bao` | badge unread |
| meFeedback | Góp ý hệ thống | ListRow | staff | `#meFeedback` | sibling `toi-gop-y` |
| meChainage | Xem lý trình của tôi | ListRow | staff | `#meChainage` | sibling `toi-ly-trinh` |
| meDevices | Thiết bị đăng nhập | ListRow | staff | `#meDevices` | sibling `toi-thiet-bi` |
| mePassword | Đổi mật khẩu | ListRow | staff | `#mePassword` | sibling `toi-doi-mat-khau` |
| meInfo | Cập nhật thông tin | ListRow | staff | `#meInfo` | sibling `toi-cap-nhat` |
| meLogout | Đăng xuất | ListRow danger | staff | `#meLogout` + confirm | **không** POST turn `toi` |
| tabMe | Tôi | Tab | * | shell chrome | `shared_kit` |

## Không có trên slug `toi` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| `/toi/gop-y` · `/toi/ly-trinh` · `/toi/thiet-bi` · `/toi/doi-mat-khau` · `/toi/cap-nhat` | sibling `{feature}` |
| `/thong-bao` · `/luu-tru` · `/cau-hinh-chuc-vu` · `/web-rmms-role-gate` | sibling BY-URL |
| POST `auth/logout` body | `login-logout` |
| PUT `auth/profile` / change-password / sessions | `toi-cap-nhat` · `toi-doi-mat-khau` · `toi-thiet-bi` |
| Submit trên shell | **không** — **GAP-MOB-ACT-07** |
| P1 `#sc-me` pack `me` | peer — **cấm** overwrite |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`. Thiếu tap/leading/badge trên `LinmListRow` → Design `kit_missing_confirm=implement_kit` (dual).

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.meHeroName` | `.large-title` / hero | `LinmLargeTitle` |
| `.meRow` | `.list` / `.row` | `LinmListRow` |
| `.viewsTile` | segment / chip | Design tile kit |
| badge meta | `.badge` | `LinmBadge` |
| wifi / signal | 4 cột sóng | `LinmNetSignalMark` |
| logout confirm | confirm dialog | PhoneFrameConfirm → kit confirm |
| toast | toast | `LinmToast` |
| tabbar | `.tabbar` | `LinmTabBar` |

## Tech factors

| Factor | Shell `toi` | Note |
|--------|-------------|------|
| GPS | no | — |
| camera | no | — |
| offline | **hub vẫn mở** | GET profile fail → fallback lastUserName / Khách |
| map | no | — |
| biometric | no | — |
| push | no | badge = sibling `thong-bao` |
| token | Keychain / Encrypted | GET `auth/profile` Bearer |

## Hành vi (không `alert`)

| Case | UI |
|------|----|
| Profile OK | Tên = `fullName` · pill org + signal |
| Profile fail / offline | Fallback lastWho / Khách · toast · **không** chặn tab |
| Guest | CTA Đăng nhập · ẩn rows staff |
| Tap sibling | Nav slug sibling (Design/Dev sau Approve) · analy **không** implement |
| Tap Đăng xuất | Confirm → `LogoutUseCase` / `login-logout` · toast **Đã đăng xuất** |
| Leave dirty | N/A |

## UNCLEAR

**none** trên field shell. Open Q = peer `me` vs `toi` ownership — PO giữ 2 slug; **không** merge artifact.

## Cấm

- Invent `api/v1/users/me` RMMS trên app  
- Gộp sibling vào slug `toi` (`GAP-MOB-ACT-01/02`)  
- Enqueue `shared_kit` / `reuse=login-logout` / submit (`GAP-MOB-ACT-05/07`)  
- «Có mạng» · watermark Gói · WebView MFE · ERP.*  

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi` / **shell** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| controlHint / UNCLEAR | file này · UNCLEAR **none** |
| Action tree | `toi-action-tree.md` |
| BFF | `toi-bff-endpoints.md` · `GET auth/profile` |
| Real-data | `toi-real-data.md` |
| Next | `/agent-po-mobile` · AC đúng **1** shell `#meRoot` / DES-MOB-ME |
| autoApprove | ON · full_pipeline `task_d844c1dc` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:23:31.000Z |
| versionGate | ok |
| contentHash | sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b |
| webCommit | 8ed41d176d050c74f7dbd84f5ecdf93c288283da |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.15.2 schemaVersion=2 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
