# PO — Requirement — toi

> Status: **confirmed** · autoApprove=ON · task `task_06b06582` · `/agent-po-mobile`  
> changeScope=`new_page` · packKind=`shell` · lane=`mobile` · **cấm** mfeStdUrl · **cấm** ERP.*

| | |
|--|--|
| Feature | `toi` |
| Title | [Mobile] Tab Tôi — shell profile hub |
| Role | `po` |
| changeScope | `new_page` (native greenfield · web `MeTabPage` SSOT) |
| packKind | `shell` (confirm analy) |
| formPattern | N/A (no submit on slug `toi`) |
| Pattern | Full-screen shell tab · scroll list |
| thisAction | **Shell Tôi only** · 1 action = 1 feature · siblings nav-only |
| peerP1 | `me` — **không** gộp / overwrite |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e ở role này |
| analyHash | `sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b` (hash skip · **cấm** re-scan demo) |

## Mục tiêu

Màn tab **Tôi** (`/toi`) trên iOS + Android: hiển thị profile thật từ BFF `GET auth/profile`, hub điều hướng tới sibling features, guest CTA đăng nhập, logout reuse `login-logout`. **Không** form submit / không ôm child form trên slug này.

## DoD / KPI

| ID | Đo được |
|----|---------|
| DOD-01 | Staff mở tab Tôi → tên = `fullName` từ GET `mobile-bff/api/v1/auth/profile` (Bearer) · **cấm** mock SSOT prod |
| DOD-02 | Guest → copy «Khách» + CTA **Đăng nhập** · ẩn rows staff |
| DOD-03 | Profile fail / offline → fallback lastWho/Khách + toast · hub **vẫn mở** (không chặn tab) |
| DOD-04 | Tap sibling row → nav đúng slug (AC chi tiết = pack sibling) · **không** implement child trên `toi` |
| DOD-05 | Đăng xuất → Confirm kit → `reuse=login-logout` · toast **Đã đăng xuất** · **không** POST logout body trong turn `toi` |
| DOD-06 | Dual iOS+Android zone `#meRoot` / DES-MOB-ME · signal copy **Tốt/TB/Yếu/Mất mạng** · **cấm** «Có mạng» · **cấm** watermark Gói |
| DOD-07 | Typography: label/tab ≥13 · field ≥16 · tab order = analy § Tab (`tabs: none` in-page) |

## Context / Demo inventory

| ID | Path | Loại | Notes |
|----|------|------|-------|
| CTX-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi.md` | feature CTX | P0 · từ analy |
| DEM-01 | **N/A** · zone web `#meRoot` `DES-MOB-ME` | web MeTabPage | packKind=shell · hash skip · **cấm** crawl DemoRoot |
| CH-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-control-hint.md` | controlHint | status=done |
| RD-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-real-data.md` | real-data §A+§B | PASS |
| AT-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-action-tree.md` | action-tree | 1 shell + siblings enqueue |
| BFF-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-bff-endpoints.md` | BFF | GET auth/profile only |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsShell/MeTabPage.tsx` | web SSOT | cite only |

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Shell tab Tôi | chrome `shell-tabs` | `shared_kit` · **không** enqueue |
| — | In-page tabs | `tabs: none` | 1 surface scroll |

## § Screens (this feature only)

### S-TOI-01 — Shell `#meRoot` / DES-MOB-ME

| Zone | Controls | Behavior |
|------|----------|----------|
| `#meProfile` | `orgSignal` · `displayName` · `activeView` · signal | Live profile + OS net · guest «Khách» |
| `#meLoginCta` | Button primary | Guest only → open `login` (reuse) |
| `data-field=views` | TileSelect | Local `viewRole` · ẩn nếu ≤1 choice · **không** API submit |
| List rows | `#meOffline` `#meNotify` `#meFeedback` `#meChainage` `#meDevices` `#mePassword` `#meInfo` | Nav sibling · badge ẩn khi 0 |
| Host-only | `#meChucVu` `#meMimic` | LinmSoft / host · **không** hiện session thường |
| `#meLogout` | ListRow danger + Confirm | `reuse=login-logout` |
| Chrome | `LinmTabBar` tab Tôi | `shell-tabs` |

**Cấm trên S-TOI-01:** child forms `/toi/gop-y|ly-trinh|thiet-bi|doi-mat-khau|cap-nhat` · PUT profile / change-password / sessions · invent `api/v1/users/me` · gộp peer `me`.

## Inventory → controlHint (cite analy)

| id | label | controlHint | AC owner |
|----|-------|-------------|----------|
| displayName | Họ tên | Text display | **toi** · GET auth/profile |
| orgSignal | companyId + tín hiệu | Text + SignalQuality | **toi** |
| views.* | Views | TileSelect local | **toi** (session) |
| loginCta | Đăng nhập | Button | reuse `login` |
| meOffline | Hàng đợi mất sóng | ListRow | nav → `luu-tru` (sibling AC) |
| meNotify | Thông báo | ListRow+badge | nav → `thong-bao` |
| meFeedback | Góp ý hệ thống | ListRow | nav → `toi-gop-y` |
| meChainage | Lý trình của tôi | ListRow | nav → `toi-ly-trinh` |
| meDevices | Thiết bị đăng nhập | ListRow | nav → `toi-thiet-bi` |
| mePassword | Đổi mật khẩu | ListRow | nav → `toi-doi-mat-khau` |
| meInfo | Cập nhật thông tin | ListRow | nav → `toi-cap-nhat` |
| meLogout | Đăng xuất | ListRow+Confirm | `reuse=login-logout` |

## § Grid AC

**N/A** — packKind=`shell` · **không** Kind B/list · **không** toolbar/menu/config grid.

## § Report AC

**N/A**

## § Leave

**N/A** — không dirty form trên shell.

## § Device AC

| Case | Expected |
|------|----------|
| Offline / profile fail | Hub mở · fallback tên · toast · **không** native `alert` |
| GPS deny | N/A (GPS=no) |
| Leave dirty | N/A |
| Signal labels | Tốt / Trung bình / Yếu / Mất mạng only |
| Dual parity | `#i-*` icons + VN copy khớp web MeTabPage |
| Type size | label/tab ≥13 · field ≥16 |
| Token | Keychain / EncryptedSharedPreferences · Bearer GET profile |
| Push | Badge unread từ chrome sibling `thong-bao` · không push setup trên `toi` |

## API (this slug)

| Call | Role |
|------|------|
| `GET mobile-bff/api/v1/auth/profile` | Enrich `fullName` · `roleCaps` · `jobTitle*` · `companyId` |
| Logout POST | **không** — `login-logout` reuse |

real-data §A/B: **PASS** · map: none · progress: none.

## Siblings (enqueue `pending_confirm` only — không AC implement trên `toi`)

`toi-gop-y` · `toi-ly-trinh` · `toi-thiet-bi` · `toi-doi-mat-khau` · `toi-cap-nhat` · `thong-bao` · `luu-tru` · (+ host `cau-hinh-chuc-vu` / `web-rmms-role-gate`)

## Open questions

**none** · peer pack `me` kept separate.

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
| feature / packKind | `toi` / **shell** |
| phase_from / phase_to | `po` **confirmed** → `design` |
| STATUS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM=N/A zone DES-MOB-ME · DI=N/A |
| controlHint / UNCLEAR | CH-01 · UNCLEAR **none** |
| real-data | RD-01 §A+§B PASS |
| Screens / Pattern / Leave | S-TOI-01 Full shell · Leave N/A · Grid/Report AC N/A |
| peerStdUrl / reviewUrl | peerStdUrl= — (**cấm** mfeStdUrl) · reviewUrl= (Design ghi sau prototype) |
| APIs | GET auth/profile · logout reuse |
| Open questions | none |
| Next AskQuestion | `design_confirm` (autoApprove=ON → tự confirm khi DoR Design PASS) |
| compact | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/handoff/po-compact.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b |
| status | confirmed |
| taskId | task_06b06582 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
