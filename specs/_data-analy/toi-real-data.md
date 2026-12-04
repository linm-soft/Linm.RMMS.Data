# Real-data bind — toi (mobile shell)

| | |
|---|---|
| feature | `toi` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Auth rewrite + enrich |
| packKind | `shell` |
| taskId | `task_d844c1dc` |
| webPage | `MeTabPage.tsx` · zone `DES-MOB-ME` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `toi-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `toi.md` · URL-MAP · GET `auth/profile` · `AuthProfileEnrichMiddleware` | Guest «Khách» · ẩn rows staff | Toast · fallback `lastUserName` · **không** chặn tab |
| `session` | Bearer · JWT `companyId` · local `viewRole` | Pill «—» · ẩn activeView | Giữ shell |
| `derived` | offlineQueue pending · notifyUnread chrome | meta/badge ẩn khi 0 | — |
| `local` | `writeViewRole` tiles | ẩn card nếu ≤1 | **không** fake API |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| displayName | Họ tên | Text display | — | GET `auth/profile` | — (readonly) | yes (`MeTabPage`) | yes |
| jobTitleName | Chức danh (optional) | Text display | — | GET `auth/profile` enrich | — | yes | yes |
| roleCaps / activeView | View đang xem | Text display | — | GET enrich + local viewRole | local only | yes | yes |
| orgSignal | Đơn vị (companyId) | Text display | — | token profile | — | yes | yes |
| heroSignal | Tín hiệu | SignalQuality | — | OS net | — | yes (map copy) | yes |
| loginCta | Đăng nhập | Button | — | — | opens `login` | yes | yes |
| views.* | Views tiles | TileSelect | — | local session | `viewRole` | yes | yes |
| meOffline.meta | N chờ | Badge/meta | — | local queue | — | yes | yes |
| meNotify.meta | Unread | Badge | — | chrome unread | — | yes | yes |
| meLogout | Đăng xuất | ListRow+Confirm | — | POST `auth/logout` via **`login-logout`** | — | yes | reuse |

§B path **khớp** `toi-bff-endpoints.md` — shell **chỉ** GET `auth/profile` (+ logout reuse).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | VIEW_CHOICES static in MeTabPage (4 role) | Dropdown invent ngoài roleCaps |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

`progress: none` — shell không vòng đời business. Session staff/guest = derived từ token.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở tab Tôi = GET profile thật» · guest CTA · sibling AC riêng |
| Design | zones `#meRoot` / `#meProfile` / rows · dual · signal copy Tốt/TB/Yếu |
| SA | giữ Auth rewrite + enrich · **cấm** ERP.* |
| Dev iOS + Android | cùng §B · prefix mobile-bff · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `DES-MOB-ME` · `#meRoot` |
| Guest name | Khách |
| Logout toast | Đã đăng xuất |
| Logout message | Bạn sẽ cần đăng nhập lại để dùng tuần đường và nghiệp vụ. |
| Signal ship | Tốt / Trung bình / Yếu / Mất mạng (**cấm** «Có mạng») |

## § Cấm

- In-app mock profile làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only `toi/profile` path  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Enqueue logout / views submit → **GAP-MOB-ACT-07**  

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
