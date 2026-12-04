# Feature context — bien-ban

> **Slug:** `bien-ban` · **Title:** Đề nghị biên bản  
> **Status:** po · **packKind:** `list` · **changeScope:** `new_page`  
> **Demo:** N/A · zone web `BB-01` / `BB-07` · **cấm** demo HTML / fake rows  
> **Lane:** native iOS + Android · **cấm** mfeStdUrl · **cấm** WebView  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** · **cấm ERP.*** / Domains/Master  
> **BFF:** `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1`  
> **Peer web (done):** `web-rmms-bien-ban.md` · `BienBanListPage` · BY-URL `/bien-ban`  
> **Queue:** `/agent-qldb-workflow-mobile` · alias `bien-ban` · task `task_e4e094a0`

## 1. Mục tiêu

Màn native **Đề nghị biên bản** (TT 72 hành lang): list petitions `kind=hanh-lang` + search + 2 CTA pills (từ tuần đường / tuần kiểm) + card → detail. **Không** form create/detail trên slug này · **không** sổ 07 · **không** invent `api/v1/bien-ban` / ERP.*.

## 2. Màn (SSOT zones — this slug)

| Id | Route / zone | Việc |
|----|--------------|------|
| BB-01 | `/bien-ban` | list cards · search · empty/loading/error · guest → login |
| BB-07 | CTA pills | «Từ tuần đường» / «Từ tuần kiểm» → child sheets |

**Peers (enqueue riêng · không gộp):** `bien-ban-td-new` · `bien-ban-tk-new` · `bien-ban-detail`.

**Out:** create/detail form · journal/finding CRUD · sổ 07 · export · status/route filter chips P1 · ERP.* · mfeStdUrl.

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Peer CTX | `docs/context/features/web-rmms-bien-ban.md` |
| Analy | `specs/_data-analy/bien-ban-control-hint.md` · `bien-ban-real-data.md` · `bien-ban-bff-endpoints.md` · `bien-ban-action-tree.md` |
| BY-URL / URL-MAP | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `/bien-ban` |
| Web page | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsBienBan/BienBanListPage.tsx` |
| DOMAIN | Patrol · petitions |

## 4. API (prefix `mobile-bff/api/v1`)

| Surface | Path | Note |
|---------|------|------|
| List | `GET patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` | **this turn** |
| Create / detail | POST / GET by id | **OUT** list · child peers |
| Journal / finding | peers TD/TK | **OUT** list |
| Export / DELETE | — | **cấm invent** |

Labels: lookup / OMS · **cấm** hardcode VN. Offline GET fail → empty + error · **cấm** fake rows.

## 5. HARD rules

| Rule | |
|------|--|
| changeScope | `new_page` · dual iOS SwiftUI + Android Compose · same BFF |
| Auth | Bearer · guest → login CTA |
| Filter | search only · **không** status/route chip P1 |
| Export | none |
| BE | ONLY Patrol petitions · **cấm ERP.*** |
| Child sheets | enqueue riêng · **không** implement create/detail trên list |
| Sổ 07 | **cấm** mở/clone · lead only trên detail peer |

## 6. Persona

| Ai | Lối |
|----|-----|
| NV tuần đường (BDTX) | list → pill «Từ tuần đường» → `bien-ban-td-new` |
| Cán bộ tuần kiểm (Khu/VP) | list → pill «Từ tuần kiểm» → `bien-ban-tk-new` |
| Guest | empty + «Đăng nhập» |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| contentHash | sha256:bien-ban-ctx-native-list-20261119a |
| writtenAt | 2026-11-19T19:28:00.000Z |
| taskId | task_e4e094a0 |
| changeScope | new_page |
| peerCite | web-rmms-bien-ban.md |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T19:58:55.674Z` |
