# Design — bien-ban (mobile list · Đề nghị biên bản)

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| title | [Design] [Mobile] Đề nghị biên bản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_0e84aa3f`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| kit_missing_confirm | **implement_kit** — LargeTitle/TopBar · search · CTA chips · list card · status badge · EmptyChrome · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` · `po/requirement.md` |
| prior · data_analy | `confirmed` · hash skip `sha256:bien-ban-analy-list-20261119a` · **cấm** re-scan |
| contentHashPrior | `sha256:bien-ban-analy-list-20261119a` |
| contentHash | `sha256:bien-ban-design-list-20261120a` |
| updatedAt | `2026-11-20T02:30:00.000Z` |
| taskId | `task_0e84aa3f` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| versionGate | `ok` |

## 0. Context

| ID | Path |
|----|------|
| CTX | `docs/context/features/bien-ban.md` |
| DA | `_data-analy/bien-ban-control-hint.md` · `bien-ban-real-data.md` · `bien-ban-bff-endpoints.md` · `bien-ban-action-tree.md` |
| PO | `po/requirement.md` · AC-01…AC-10 dual |
| DEM | `ui/prototype/{ios,android}/index.html` · zone `BB-01` / `BB-07` |
| peer cite | `web-rmms-bien-ban` · `bien-ban-td-new` · `bien-ban-tk-new` · `bien-ban-detail` · **không overwrite** |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView-as-app / ERP.* / invent `api/v1/bien-ban` / export toolbar / typed CRUD / status-route filter chips P1 / gộp create·detail form trên slug.  
**Hash skip:** inventory + controlHint + real-data §A+§B — **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| Surface | Push list `#BB-01` · entry home/Field · back → home/Field · guest → login |
| Action this slug | GET `patrol/petitions?kind=hanh-lang` · search debounce · cards → detail · pills → create TD/TK · **không** POST/GET-by-id trên list |
| Frame | iOS 390×844 · Android 412×915 |
| Filter | **search only** · debounce 300ms → GET `search` · **không** status/route chip P1 |
| Map | **none** |
| BFF | GET `patrol/petitions` · Mobile.Bff · DOMAIN Patrol · **cấm** invent / ERP.* |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-BB-LIST` `#BB-01` | Đề nghị biên bản | LargeTitle · search · pills · cards · states |
| `DES-MOB-BB-PILLS` `#BB-07` | CTA tạo | «Từ tuần đường» / «Từ tuần kiểm» → child sheets |
| `DES-MOB-BB-CARD` `row.*` | Card đề nghị | press → `/bien-ban/:id` |
| `DES-MOB-BB-GUEST` `#guestGate` | Guest | «Đăng nhập» → login |

### IA lock

```
home / Field
└── bien-ban / BB-01                 ← THIS
    ├── back → home/Field
    ├── search debounce → GET search
    ├── BB-07 btnCreateTd → /bien-ban/td/new (bien-ban-td-new)
    ├── BB-07 btnCreateTk → /bien-ban/tk/new (bien-ban-tk-new)
    ├── row press → /bien-ban/:id (bien-ban-detail)
    └── !auth → guestGate → login
```

**Cấm** gộp create TD/TK / detail / sổ 07 / journal·finding CRUD · invent export · start siblings trong task này.

## 3. Field inventory (kit dual · control-hint)

| Field | VN | Kit dual | Notes |
|-------|----|----------|-------|
| pageTitle | Đề nghị biên bản | `LinmLargeTitle` / TopBar | lookup `bienBan.list.title` |
| search | Tìm mã, tuyến, nội dung… | search field | debounce 300 → GET `search` |
| btnCreateTd | Từ tuần đường | Button chip | → `bien-ban-td-new` |
| btnCreateTk | Từ tuần kiểm | Button chip | → `bien-ban-tk-new` |
| listLoading | Đang tải… | Loading | GET in-flight |
| listError | Không tải danh sách. Thử lại. | Banner + toast | retry |
| listEmpty | Chưa có đề nghị hành lang | EmptyChrome | + hint create pills |
| row.code | (mã) | Text title | DTO `code` |
| row.status | (trạng thái) | Badge / chip | PETITION_STATUS · fallback «Chưa phân loại» |
| row.kind | Hành lang / … | Text meta | prefer `hanh-lang` |
| row.route | (tuyến) | Text meta | DTO `route` |
| row.km | (km) | Text meta | `kmText` chainage |
| row.content | (nội dung) | Text body | truncate 120 |
| guestLogin | Đăng nhập | Button primary | !auth → login |
| status/route chips / export | — | **OUT** | GAP-F-BB-02 · **cấm invent** |

### Demo cards (UI only · **không** fake GET 200 SSOT)

| code | status | kind | route · km | content |
|------|--------|------|------------|---------|
| ĐN-HL-2401 | Mới | Hành lang | QL.1 · Km 12+100–12+250 | Lấn chiếm hành lang đoạn cầu |
| ĐN-HL-2398 | Đang xử lý | Hành lang | HCM · Km 5+000 | Biển báo bị che · cần kiểm tra |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | CTA · chips · links |
| deep | `#086A9A` | pressed / chip text |
| success | `#3CB448` | status ok |
| warn | `#FCB43C` | status warn |
| danger | `#F03C30` | error |
| surface iOS | `#F2F2F7` | page bg |
| surface Android | `#FFFBFE` | page bg (parity ok `#F2F2F7` proto) |
| card | `#FFFFFF` | list cards |
| radius card | 14–16 | pressable card |

**Cấm** M3 tím · purple glow · raw alert.

## 5. States

| State | UI |
|-------|-----|
| guest | empty + primary «Đăng nhập» · **không** mock list |
| loading | spinner / «Đang tải…» · hide list |
| ready | cards từ GET |
| empty | EmptyChrome + hint pills |
| error | banner + toast · **cấm** fake rows |
| offline | same as error · clear items |

## 6. API bind (list only)

| Call | UI |
|------|-----|
| `GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` | list cards |
| OUT | POST petitions · GET by id · journal/finding · invent bien-ban · ERP.* · export |

## 7. DoR / confirm

| Gate | Result |
|------|--------|
| dual prototype ios+android | **PASS** |
| ux-analy §1–§9 | **PASS** |
| html-to-native-map | **PASS** |
| real-data §A+§B | **PASS** (hash skip) |
| design_confirm | **approve** (autoApprove=ON) |
| hash skip / no rescan | **PASS** · `GAP-DES-DEMO-RESCAN-01` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-design-list-20261120a |
| taskId | task_0e84aa3f |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
