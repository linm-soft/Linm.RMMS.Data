# Action tree — toi (verify web MeTabPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `MeTabPage.tsx`  
Verify rows `#meRoot` — **không** bịa nút.

```
toi                              ← kind=shell · /toi · DES-MOB-ME · **this turn**
├── login                        ← guest #meLoginCta · reuse/shell login · **không** enqueue turn này nếu login đã có
├── views (local)                ← tiles viewRole · shared_kit/session · **không** enqueue
├── cau-hinh-chuc-vu             ← #meChucVu · LinmSoft only · enqueue sibling
├── web-rmms-role-gate           ← #meMimic · host only · enqueue sibling
├── luu-tru                      ← #meOffline · /luu-tru · enqueue sibling
├── toi-signal                   ← #meSignal · shared_kit · skip
├── thong-bao                    ← #meNotify · /thong-bao · enqueue sibling
├── toi-gop-y                    ← #meFeedback · /toi/gop-y · enqueue sibling
├── toi-ly-trinh                 ← #meChainage · /toi/ly-trinh · enqueue sibling
├── toi-thiet-bi                 ← #meDevices · /toi/thiet-bi · enqueue sibling
├── toi-doi-mat-khau             ← #mePassword · /toi/doi-mat-khau · enqueue sibling
├── toi-cap-nhat                 ← #meInfo · /toi/cap-nhat · enqueue sibling
└── login-logout                 ← #meLogout · reuse=login-logout · **không** enqueue
```

Tab shell = `shell-tabs` `shared_kit` — **không** enqueue.  
Children `toi-gop-y-moi` / `toi-gop-y-detail` = dưới `toi-gop-y` — **không** từ hub trực tiếp.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi` | — | Tab Tôi / shell | `#meRoot` `DES-MOB-ME` | shell | unique | — | `.meHero` · `LinmLargeTitle` | **this turn** `task_d844c1dc` |
| `login` | `toi` | Đăng nhập (guest) | `#meLoginCta` | shell | shared_action | `login` | `LinmPrimaryButton` | **không** (đã có pack login) |
| `cau-hinh-chuc-vu` | `toi` | Cấu hình chức vụ | `#meChucVu` | sheet | unique | — | `LinmListRow` | **pending_confirm** (LinmSoft) |
| `web-rmms-role-gate` | `toi` | Mimic user | `#meMimic` | shell | unique | — | `LinmListRow` | **pending_confirm** (host) |
| `luu-tru` | `toi` | Hàng đợi mất sóng | `#meOffline` → `/luu-tru` | list | unique | — | `LinmListRow` `#i-sync` | **pending_confirm** |
| `toi-signal` | `toi` | Tín hiệu | `#meSignal` | — | shared_kit | — | `LinmNetSignalMark` | **không** |
| `thong-bao` | `toi` | Thông báo | `#meNotify` → `/thong-bao` | list | unique | — | `LinmListRow` `#i-bell` | **pending_confirm** |
| `toi-gop-y` | `toi` | Góp ý hệ thống | `#meFeedback` | list | unique | — | `LinmListRow` `#i-info` | **pending_confirm** |
| `toi-ly-trinh` | `toi` | Lý trình của tôi | `#meChainage` | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `toi-thiet-bi` | `toi` | Thiết bị đăng nhập | `#meDevices` | list | unique | — | `LinmListRow` | **pending_confirm** |
| `toi-doi-mat-khau` | `toi` | Đổi mật khẩu | `#mePassword` | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `toi-cap-nhat` | `toi` | Cập nhật thông tin | `#meInfo` | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `login-logout` | `toi` | Đăng xuất | `#meLogout` | shell | shared_action | `login-logout` | `LinmListRow` danger | **không** (reuse) |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Tab Tôi | `shell-tabs` |
| Views tiles | local session |
| Tín hiệu / pill wifi | `shared_kit` |
| Badge 0 | `LinmBadge` ẩn |
| Confirm logout chrome | kit · action = reuse logout |
| Peer P1 `me` | pack khác |

**GAP-MOB-ACT-01:** không. Shell = 1 slug `toi`.  
**GAP-MOB-ACT-02:** không. Không child form trên shell.  
**GAP-MOB-ACT-03:** siblings có route = enqueue `pending_confirm` (không start trước Approve).  
**GAP-MOB-ACT-07:** không enqueue submit.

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
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.15.2 schemaVersion=2 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
