# Team lead — Task — web-rmms-ph-net

> Status: **confirmed** · `task_acc577ad` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T04:30:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e`

| | |
|--|--|
| Feature | `web-rmms-ph-net` |
| Title | PH-net — Mạng lưới đường bộ (Cục) · List(+Detail RO) phone |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = phone List(+Detail RO)** — **≠** Kind B Modal/Slideout |
| changeScope | `edit_page` · **cấm** `new_page`+Asset · 1 nút PH-net only |
| formPattern | Mobile ≤430 · List(+Detail RO) · no write P1 |
| formType pack | Phone list RO · §2a Kind B Grid/filter/CRUD T-* = **N/A** |
| DES-GRID / LinErpListFilterBar | **N/A** phone |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · Integration `road-routes` · **cấm ERP.*** · **cấm Web BFF** · **cấm invent PhNet*** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| mfeStdRoute | alias `/web-rmms-ph-net` |
| productRoute | `/cuc/mang-luoi` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **none** · Step 4b **skip** |
| taskId | `task_acc577ad` |
| versionGate | `ok` |

**Cấm:** implement code ở TL · ERP.* · invent `PhNet*` · invent product route · POST/PUT/DELETE P1 · GPS/map · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF.

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-net-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | Wire hub net/netSub → Live List(+Detail RO) mạng lưới · auth next= · mount alias |
| Screens | PH-00 · PH-HUB · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC |
| In | Hub 1 nút · search/list/detail RO · session gate · public `/cuc`+hotline giữ |
| Out | `/hoat-dong` PH-net · write API · invent PhNet* · Kind B · DES-GRID · GPS/map |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→product | `/web-rmms-ph-net` → `/cuc/mang-luoi` | **selected** — Design GAP-PH-ROUTE-ALIAS · Dev mount |
| B invent product | — | **cấm** |
| C custom | — | không |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-net` | mfeStdRoute / mfeStdUrl |
| hub | `/cuc/thong-tin` | PH-HUB · InfoHub net/netSub |
| list | `/cuc/mang-luoi` | product · PH-01..05 |
| detail | `/cuc/mang-luoi/:id` (or in-stack detail) | PH-10 · RO |
| auth | `/dang-nhap?next=/cuc/mang-luoi` | PH-AUTH |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng PH-net |
| hoat-dong | `/hoat-dong` | **no-op** · không nút PH-net |

## 3. FormMode ↔ API (Live KEEP)

| Mode | Zone | API |
|------|------|-----|
| hub nav | PH-HUB | — (navigate only · bỏ wait) |
| list/search | PH-01..05 | API-01 GET `mobile-bff/api/v1/integration/road-routes/search` (+ optional list) |
| detail | PH-10 | API-02 GET `…/road-routes/{id}` RO |
| auth | PH-AUTH | session · `/dang-nhap?next=` |
| write | — | **OUT** · **cấm** POST/PUT/DELETE P1 |

## 4. PackKind N/A (Kind B §2a — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** phone |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | RO only · errors = toast/`useAlert` · **cấm** native |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 | **N/A** | API mới = none · entity/migration = skip · **cấm** invent PhNet* |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 | **N/A** | không CRUD / filter bar |
| T-UI-RPT-* · T-UI-MAP-01 · T-UI-GPS-* · T-UI-AI-* · T-UI-CAM-* | **N/A** | map cite only · GPS out |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB: InfoHub `net`/`netSub` · **bỏ wait** · navigate → `/cuc/mang-luoi` · 1 nút only · LOOKUP `web-rmms-cuc-public` |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-net` mount → same product `/cuc/mang-luoi` · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-LIST-01 | Dev | T-UI-MOUNT-01 | `/agent-dev` | PH-01..05: Text/Search + ListRow Code/Name/Kind/Class + pager · Live GET search · **cấm** DES-GRID / Kind B shell |
| T-UI-EMPTY-01 | Dev | T-UI-LIST-01 | `/agent-dev` | Empty + retry Button · error toast/`useAlert` · **cấm** `window.alert` |
| T-UI-DETAIL-01 | Dev | T-UI-LIST-01 | `/agent-dev` | PH-10: Text RO DTO · GET `{id}` · back list · **cấm** edit controls |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token → replace `/dang-nhap?next=/cuc/mang-luoi` · giữ public `/cuc` + `/cuc/duong-day-nong` |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-LIST-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone List(+Detail RO) · **cấm** ERP Modal/Slideout |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate `/cuc/mang-luoi*` · **không** invent PhNet permission |
| T-BE-RO-01 | Dev | — | `/agent-dev` | Client Mobile.Bff `:5202` `mobile-bff/api/v1/integration/road-routes*` only · **cấm** invent PhNet* · **cấm** Web BFF · **cấm** ERP.* · write OUT |
| T-QA-LIST-01 | QA | Dev PASS | `/agent-qa` | Live mfeStdUrl: hub wire · list search/row/pager · detail RO · auth next · empty/error · PNG zones PH-* · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-LIST-01 | `/agent-qa` | Label/type phone list theo `typography-analy-qa` |
| T-QA-TAB-01 | QA | T-QA-LIST-01 | `/agent-qa` | Tab/focus search→rows→detail→back (no trap) |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · InfoHub | invent hub routes |
| Labels | `useFormOptions()` / LOOKUP_STATIC `web-rmms-cuc-public` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | Integration `road-routes` Live | invent PhNet* · ERP.* · Web BFF |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |

## 7. implement.wire

1. Edit InfoHub: `net`/`netSub` → `/cuc/mang-luoi` · remove wait.  
2. Mount alias `/web-rmms-ph-net` → product list(+detail) page(s).  
3. New/edit CucPublic list(+detail) under `/cuc/mang-luoi` — Live GET search/list/detail RO.  
4. Auth gate: no token → `/dang-nhap?next=/cuc/mang-luoi`.  
5. BFF: Mobile.Bff `:5202` `mobile-bff/api/v1/integration/road-routes*` only.  
6. `/hoat-dong`: **no** PH-net button (no-op).

## 8. implement.state

- List query: search + page/pageSize.  
- Detail: selected id → GET `{id}`.  
- Auth: `next` query on login redirect.  
- **Không** form dirty store · **không** write mutation · **không** GPS.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions` only.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (RO)  
- **Cấm** `/erp-filter-form` · invent PhNet* · ERP.*  

## 11. Open → Dev

- GAP-PH-ROUTE-ALIAS — Dev mount alias→product (Design chốt)  
- GAP-PH-DOMAIN-MAP — **resolved** SA · Integration `road-routes`  
- NOTE-HOAT-DONG · NOTE-SCOPE — **CLOSED** (accepted)

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B N/A ghi rõ | PASS |
| route_confirm alias→product | PASS (autoApprove) |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_acc577ad`

## Next

- `/agent-dev` · implement/`web-rmms-ph-net.md` · e2e **chỉ** `/agent-qa*`
