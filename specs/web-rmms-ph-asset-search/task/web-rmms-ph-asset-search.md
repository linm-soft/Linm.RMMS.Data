# Team lead — Task — web-rmms-ph-asset-search

> Status: **confirmed** · `task_ebc66487` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T08:30:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-search` |
| Title | PH asset-search — Tra cứu tài sản · Live List(+Detail RO) |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = Mobile List(+Detail RO)** — **≠** Kind B Modal/Slideout · **≠** hub-placeholder-only |
| changeScope | `edit_page` · **cấm** `new_page`+Asset · 1 nút hub `assetSearch` only |
| formPattern | Mobile ≤430 · List(+Detail RO) · no write P1 · no chart/stat |
| formType pack | Phone Live list+search · §2a Kind B Grid/filter/CRUD T-* = **N/A** |
| DES-GRID / LinErpListFilterBar | **N/A** phone list · AC-L01…L13 · AC-D01…D06 |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · Asset/`asset` · **cấm ERP.*** · **cấm Web BFF** · **cấm invent AssetSearch*** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| mfeStdRoute | alias `/web-rmms-ph-asset-search` |
| productRoute | list `/cuc/tai-san/tra-cuu` · detail `/cuc/tai-san/tra-cuu/:id` |
| twinHub / twinList | `/hoat-dong/tai-san` · `/hoat-dong/tai-san/tra-cuu` (nếu hàng có) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **none** · Step 4b **skip** |
| TZ / XCO / SHARE | n/a / n/a / tenant_keep · SHARE autoApprove gates |
| taskId | `task_ebc66487` |
| versionGate | `ok` |
| team_lead_confirm | **approve** |
| route_confirm | alias→product `/cuc/tai-san/tra-cuu` |
| sourceFormReady | `yes` |

**Cấm:** implement code ở TL · ERP.* · invent `AssetSearch*` · write POST/PUT/DELETE · chart/stat · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF · siblings · Kind B filterBar · fake list không Live.

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-asset-search-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | Hub tile `assetSearch` **bỏ** placeholder → Nav Live list · list search+pager · detail RO · alias mount product · auth next= |
| Screens | PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| In | 1 nút hub (+ twin) · Live GET search/list · detail GET {id} · labels LOOKUP · toast errors · public keep |
| Out | invent AssetSearch* · write · chart/stat (NOTE-STAT) · Kind B · DES-GRID · ERP.* · Web BFF · siblings |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→product list | `/web-rmms-ph-asset-search` → `/cuc/tai-san/tra-cuu` | **selected** — Design GAP-PH-ROUTE-ALIAS RESOLVED · Dev mount |
| B alias→hub-focus only | hub stub no list | **cấm** — P1 cần Live list |
| C invent product | — | **cấm** |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-asset-search` | mfeStdRoute / mfeStdUrl · **→ product list** |
| hub | `/cuc/tai-san` | PH-HUB · AssetHub `assetSearch` · **drop** placeholder · Nav → list |
| list | `/cuc/tai-san/tra-cuu` | PH-01… · Live search+pager |
| detail | `/cuc/tai-san/tra-cuu/:id` | PH-10 · GET {id} RO · hide-null |
| twin.hub | `/hoat-dong/tai-san` | PH-TWIN · cùng nút nếu hàng có |
| twin.list | `/hoat-dong/tai-san/tra-cuu` | twin list nếu hàng có |
| auth | `/dang-nhap?next=/cuc/tai-san/tra-cuu` | PH-AUTH |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng |

## 3. FormMode ↔ API (Live List+Detail RO)

| Mode | Zone | API |
|------|------|-----|
| hub nav | PH-HUB / PH-TWIN | — (Nav only · **bỏ** `data-placeholder`) |
| list search | PH-01…PH-05 | **GET** `mobile-bff/api/v1/asset/road-assets?search&page&pageSize` |
| detail RO | PH-10 | **GET** `mobile-bff/api/v1/asset/road-assets/{id}` |
| auth | PH-AUTH | session · `/dang-nhap?next=` |
| write | — | **OUT** · **cấm** POST/PUT/DELETE |
| chart/stat | — | **OUT** NOTE-STAT CLOSED |

## 4. PackKind N/A (Kind B §2a — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** phone list |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | no dirty · errors = toast/`useAlert` · **cấm** native |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 | **N/A** | API mới = none · migration skip · **cấm** invent AssetSearch* |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 | **N/A** | không CRUD / filter bar |
| T-UI-RPT-* · T-UI-MAP-01 (edit) · T-UI-AI-* · T-UI-CAM-* | **N/A** | map cite `/gis?focus=` display-only only · chart out |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB (+ twin): tile LOOKUP `assetSearch` · **bỏ** placeholder · Nav → `/cuc/tai-san/tra-cuu` · 1 nút only · **cấm** siblings |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-asset-search` → product `/cuc/tai-san/tra-cuu` (+ detail `/:id`) · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-LIST-01 | Dev | T-UI-MOUNT-01 | `/agent-dev` | PH-01…: Live GET search+page+pageSize · rows Code/Type/Route RO · pager · **cấm** invent AssetSearch* |
| T-UI-EMPTY-01 | Dev | T-UI-LIST-01 | `/agent-dev` | Empty + retry · error toast · **cấm** native alert |
| T-UI-DETAIL-01 | Dev | T-UI-LIST-01 | `/agent-dev` | PH-10: GET `{id}` RO · hide-null · GPS display-only · map cite `/gis?focus=` only |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token → replace `/dang-nhap?next=/cuc/tai-san/tra-cuu` · giữ public `/cuc` + hotline |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-LIST-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone List(+Detail) · AC-L01…L13 · AC-D01…D06 · **cấm** ERP Modal/Slideout |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI · labels `useFormOptions`/`LOOKUP` only |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate list/detail · **không** invent AssetSearch permission |
| T-BE-RO-01 | Dev | — | `/agent-dev` | Client Live bind **chỉ** `GET …/asset/road-assets` (+ `/{id}`) via Mobile.Bff · **cấm** invent · **cấm** Web BFF · **cấm** ERP.* · write OUT |
| T-BE-GUARD-01 | Dev | T-BE-RO-01 | `/agent-dev` | **Không** POST/PUT/DELETE · **không** chart/stat API · **không** invent AssetSearch* DTO/controller |
| T-QA-LIST-01 | QA | Dev PASS | `/agent-qa` | Live mfeStdUrl: search+pager rows · empty/error · alias→product · auth next · PNG zones · e2eQa queued |
| T-QA-DETAIL-01 | QA | T-QA-LIST-01 | `/agent-qa` | Detail RO · hide-null · no write controls |
| T-QA-HUB-01 | QA | Dev PASS | `/agent-qa` | Hub Nav (no placeholder) · twin nếu có · 1 nút |
| T-QA-TYP-01 | QA | T-QA-LIST-01 | `/agent-qa` | Label/type phone list theo `typography-analy-qa` |
| T-QA-TAB-01 | QA | T-QA-LIST-01 | `/agent-qa` | Tab/focus search+rows+detail · no trap |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · AssetHub / CucPublic | invent hub routes · siblings |
| Labels | `useFormOptions()` / LOOKUP_STATIC `web-rmms-activity` · `assetSearch` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | Asset `road-assets` via Mobile.Bff :5202 | invent AssetSearch* · ERP.* · Web BFF · write |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |
| Peer | — | copy placeholder-only siblings · invent list DTO |

## 7. implement.wire

1. Edit AssetHub (`/cuc/tai-san` + twin): tile `assetSearch` · **bỏ** `data-placeholder` · Nav → `/cuc/tai-san/tra-cuu`.  
2. Mount alias `/web-rmms-ph-asset-search` → product list (+ detail `/:id`).  
3. List page: Live GET `mobile-bff/api/v1/asset/road-assets?search&page&pageSize` · rows RO · pager · empty/retry.  
4. Detail: GET `…/road-assets/{id}` RO · hide-null.  
5. Auth gate: no token → `/dang-nhap?next=/cuc/tai-san/tra-cuu`.  
6. **Cấm** invent AssetSearch* · **cấm** write · **cấm** chart/stat · **cấm** ERP.* / Web BFF.

## 8. implement.state

- Hub: no placeholder · Nav opens list.  
- Alias: resolves to product list.  
- List: search debounce → GET · pager · empty/error toast.  
- Detail: row → `/:id` · RO fields · hide-null.  
- Auth: `next` query on login redirect.  
- **Không** write mutation · **không** invent endpoint.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions('web-rmms-activity')` · key `assetSearch` only.  
- List/detail data = Live API only · **cấm** seed fake rows trên UI prod.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (Live)  
- **Cấm** `/erp-filter-form` · invent AssetSearch* · ERP.* · write · chart wire

## 11. Open → Dev

- GAP-PH-ROUTE-ALIAS — Dev mount alias→product (Design chốt)  
- GAP-PH-DOMAIN-MAP — **RESOLVED** SA · Asset `road-assets`  
- NOTE-STAT — **CLOSED** · list+search only · chart out  
- none blocking TL Live-list DoD

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B N/A ghi rõ · Live list ACTIVE | PASS |
| route_confirm alias→product | PASS (autoApprove) |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_ebc66487`

## Next

- `/agent-dev` · implement/`web-rmms-ph-asset-search.md` · e2e **chỉ** `/agent-qa*`
