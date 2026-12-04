# Control hint — bien-ban (list · `/bien-ban`)

| | |
|---|---|
| feature | `bien-ban` |
| title | Đề nghị biên bản |
| kind | `list` |
| packKind đề xuất | `list` (cards + search · CTA create → child sheets · **cấm** typed Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `BienBanListPage` SSOT · BY-URL list) |
| status | **done** |
| taskId | `task_9c1c605a` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `BB-01` / `BB-07` |
| ctx | **MISSING** `docs/context/features/bien-ban.md` — cite peer `web-rmms-bien-ban.md` · PO tạo CTX slug native |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsBienBan/BienBanListPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/bien-ban` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `BienBanListPage` · `GET /patrol/petitions` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T19:26:00.000Z` |
| thisAction | **List đề nghị biên bản** only · `kind=hanh-lang` · search · cards → detail · pills → create TD/TK · **không** implement create/detail form trên slug này |
| parent | Field / home · peers tuần đường / tuần kiểm (deep link vào child create) |
| peer | `bien-ban-td-new` · `bien-ban-tk-new` · `bien-ban-detail` · `web-rmms-bien-ban` (web done) — **không** overwrite |

**Cấm:** invent `api/v1/bien-ban` · ERP.* · Domains/Master · mfeStdUrl · sổ 07 form · journal/finding CRUD trên list · Excel/export toolbar · ship mock list khi BFF OK · hardcode VN ngoài lookup keys · fake GPS.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`bien-ban-bff-endpoints.md`](bien-ban-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`bien-ban-real-data.md`](bien-ban-real-data.md) | 6b bind §A–§F |
| [`bien-ban-action-tree.md`](bien-ban-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `BB-01` · `data-zone=BB-01` · `data-list-surface=cards` | petitions `kind=hanh-lang` |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: search only` | debounce 300ms → GET `search` · **không** status/route chip P1 (BB-07 optional P2) |
| — | Create pills | `BB-07` kindPills | CTA «Từ tuần đường» / «Từ tuần kiểm» · **≠** filter chips |
| — | Toolbar | `toolbar: none` | title shell · **không** reload icon riêng |
| — | Toolbar export | `export: none` | pack list · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX peer + live API) | Surface |
|----|------------------------|---------------------------|---------|
| GAP-MOB-BB-NAV-01 | native stub / chưa route | Dual list `/bien-ban` · back → home/Field | entry |
| GAP-MOB-BB-SCR-01 | Web `BB-01` cards | Dual Design pack + reviewUrl | screen |
| GAP-MOB-BB-API-01 | Web GET `patrol/petitions?kind=hanh-lang` | Native cùng Mobile.Bff proxy | data |
| GAP-MOB-BB-ACT-01 | pills + row → child routes | enqueue child sheets `*-td-new` / `*-tk-new` / `*-detail` | nav |
| GAP-MOB-BB-KIT-01 | search + cards + empty/error | Native kit dual · **cấm** raw alert | list |

## UI control — như thế nào

Màn `BB-01` = title «Đề nghị biên bản» + search + 2 CTA pills + list cards (code · status · kind · route · km · content truncate) · empty/loading/error · guest → login.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Đề nghị biên bản» · lookup `bienBan.list.title` |
| search | Text search | search field | placeholder «Tìm mã, tuyến, nội dung…» · debounce → GET |
| btnCreateTd | Button secondary / chip | pill CTA | «Từ tuần đường» → `/bien-ban/td/new` |
| btnCreateTk | Button secondary / chip | pill CTA | «Từ tuần kiểm» → `/bien-ban/tk/new` |
| listLoading | Loading | indicator | «Đang tải…» |
| listError | Text error | inline / toast | loadError |
| listEmpty | Empty | empty state | «Chưa có đề nghị hành lang» + hint |
| row | List card press | pressable card | → `/bien-ban/:id` |
| row.code | Text title | title | DTO `code` |
| row.status | Badge / chip | status chip | lookup status · fallback «Chưa phân loại» |
| row.kind | Text meta | caption | kind label (`hanh-lang` → Hành lang) |
| row.route | Text meta | caption | DTO `route` |
| row.km | Text meta | caption | `kmText` chainage |
| row.content | Text body | body truncate 120 | DTO `content` |
| guestGate | Empty + CTA | empty + primary | «Đăng nhập…» → login |
| export / filter chips status | — | **OUT** | web P1 **không** |

## Fields (`BB-01` — dual copy via lookup / OMS)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Đề nghị biên bản | LargeTitle | * | lookup | `bienBan.list.title` |
| search | Tìm mã, tuyến, nội dung… | Text search | | GET `search` | debounce 300 |
| btnCreateTd | Từ tuần đường | Button chip | * | nav | → `bien-ban-td-new` |
| btnCreateTk | Từ tuần kiểm | Button chip | * | nav | → `bien-ban-tk-new` |
| row.code | (mã) | Text | * | GET | — |
| row.status | (trạng thái) | Badge | * | GET | `moi`… · PETITION_STATUS |
| row.kind | Hành lang / … | Text meta | * | GET | prefer `hanh-lang` |
| row.route | (tuyến) | Text meta | * | GET | — |
| row.km | (km) | Text meta | | GET | chainageSpanText |
| row.content | (nội dung) | Text | * | GET | truncate 120 |
| empty | Chưa có đề nghị hành lang | Empty | | 0 items | + hint create |
| guestLogin | Đăng nhập | Button primary | * if !auth | nav | → login |
| status/route filter chips | — | **OUT P1** | | — | BB-07 optional P2 |
| Excel / export | — | **OUT** | | — | **cấm invent** |

## Không có trên slug `bien-ban` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Create TD/TK form | peer `bien-ban-td-new` / `bien-ban-tk-new` |
| Detail RO + leadSo07 | peer `bien-ban-detail` |
| Journal / finding CRUD | peers tuần đường / tuần kiểm |
| Sổ 07 form | **cấm** mở/clone · lead only trên detail |
| GPS pin / save petition | child create sheets |
| Excel / export / DELETE | web **không** |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `BB-01` | list page | LargeTitle + scroll |
| `.search` | search | search field |
| `.kindPills` `BB-07` | CTA row | 2 chips |
| `.listCard` | card row | pressable card |
| `.chip` status | badge | status |
| `.empty` / `.loading` / `.error` | states | empty / spinner / inline |
| guest gate | auth empty | primary login |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth | Bearer · guest → login gate (web pattern) |
| Query | `kind=hanh-lang` · `page=1` · `pageSize=50` · `search` |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Patrol `petitions` · **cấm** ERP.* / Domains/Master |
| Labels | lookup / form-options · **cấm** hardcode VN |
| Offline | GET fail → empty + error toast · **cấm** fake rows |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-F-BB-01 | CTX `bien-ban.md` MISSING — PO tạo từ peer `web-rmms-bien-ban.md` + packet |
| GAP-F-BB-02 | Export / status-route filter P1 OUT · **cấm invent** |
| GAP-F-BB-03 | Child sheets riêng STATUS · **không** implement create/detail trên list turn |
| GAP-F-BB-04 | Sổ 07 lead = detail peer · Mobile host = false |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:26:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-analy-list-20261119a |
| taskId | `task_9c1c605a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
