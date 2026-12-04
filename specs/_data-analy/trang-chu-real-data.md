# Real-data bind — trang-chu (mobile hub)

| | |
|---|---|
| feature | `trang-chu` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Auth rewrite + enrich · integration proxy |
| packKind | `hub` |
| taskId | `task_f20fca47` |
| webPage | `HomePage.tsx` · zones `HM-*` / `LAY-SUP` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `trang-chu-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX · URL-MAP · GET `auth/profile` · `notification/overview` · `integration/road-routes/search` · `integration/asset-types` | Guest UI · wallet placeholder «—» | Toast loadError · **không** chặn tab |
| `session` | Bearer · JWT `companyId` · local `viewRole` / roleCaps | Pill «—» · ẩn tiles | Giữ hub |
| `local` | Guest FAQ/privacy static · OS signal | — | — |
| `derived` | menuMode from roleCaps | ẩn quick/grid theo mode | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| profile.fullName | Họ tên | Text display | — | GET `auth/profile` | — (readonly) | yes (`HomePage`/`StaffHero`) | yes |
| roleCaps / menuMode | Filter tiles | derived | — | GET enrich | — | yes | yes |
| orgSignal | Đơn vị | Text display | — | token `companyId` | — | yes | yes |
| heroSignal | Tín hiệu | SignalQuality | — | OS net | — | yes | yes |
| activeView | View chip | Chip nav | — | enrich + local | opens `web-rmms-role-gate` | yes | yes |
| notifyPrefetch | Overview | derived | — | GET `notification/overview` | — | yes | yes |
| walletTitle | Tuyến ví | Text RO | — | GET `integration/road-routes/search` | — | yes | yes |
| walletSub.count | Số loại KCHT | Number RO | — | GET `integration/asset-types` → `totalCount` | — | yes | yes |
| guestFaq / guestPrivacy | FAQ / Privacy | Sheet static | — | — | local | yes | yes |
| guestLoginCta | Đăng nhập | Button | — | — | opens `dang-nhap` | yes | yes |
| qa* / grid* / wallet / supervise* | Nav tiles | Quick/HomeTile | — | — | sibling routes | yes | yes |

§B path **khớp** `trang-chu-bff-endpoints.md`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | wallet dùng search pageSize=1 · **không** catalog picker trên hub | — | Dropdown invent tile labels ngoài `HOME_LOOKUP_STATIC` / formOptions |

## §D — Map / vẽ

`map: none` — map camera = sibling `giam-sat-ban-do-camera`.

## §E — Progress / vòng đời

`progress: none` — hub không vòng đời business. Guest/staff = derived token.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở hub = data thật profile/wallet» · roleCaps filter · sibling AC riêng |
| Design | zones HM-* / LAY-SUP · dual · signal Tốt/TB/Yếu/Mất mạng |
| SA | giữ Auth enrich + integration proxy · **cấm** ERP.* · **cấm** invent HomeController |
| Dev iOS + Android | cùng §B · prefix mobile-bff · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `HM-00`…`HM-06` · `LAY-SUP` |
| Guest | FAQ / privacy / Đăng nhập |
| loadError | Không tải được hồ sơ hoặc thông báo. Thử lại. |
| Signal ship | Tốt / Trung bình / Yếu / Mất mạng (**cấm** «Có mạng») |
| Foot | watermark — **cấm** ship |

## § Cấm

- In-app mock profile/wallet làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only `trang-chu/*` path  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Enqueue submit / FAQ API → **GAP-MOB-ACT-07**

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:43:32.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
