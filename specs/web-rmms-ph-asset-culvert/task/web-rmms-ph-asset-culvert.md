# Team lead — Task — web-rmms-ph-asset-culvert

> Status: **confirmed** · `task_3fa3cfbb` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T06:55:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-culvert` |
| Title | Cống · hub placeholder P1 (list deferred) |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = Mobile hub placeholder** — **≠** Kind B Modal/Slideout · **≠** Live list P1 |
| changeScope | `edit_page` · **cấm** `new_page`+Asset desktop · 1 nút `culvert` / LOOKUP `assetCulvert` only |
| formPattern | Mobile ≤430 · hub placeholder · **giữ** `data-placeholder=1` · no Live bind P1 |
| formType pack | Phone hub placeholder · §2a Kind B Grid/filter/CRUD T-* = **N/A** |
| DES-GRID / LinErpListFilterBar | **N/A** phone · filterBar Kind B **N/A** |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · cite Asset/Integration only · **cấm ERP.*** · **cấm Web BFF** · **cấm invent PhAssetCulvert*** · **cấm** bind road-assets P1 · **cấm** gán mã asset-types · **≠** ph-net `road-routes` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-culvert` |
| mfeStdRoute | alias `/web-rmms-ph-asset-culvert` |
| productRoute (deferred) | `/cuc/tai-san/cong` · **P1 không mount list** |
| twinHub | `/hoat-dong/tai-san` · cùng 1 nút nếu hàng có |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **none** · Step 4b **skip** @ SA/TL |
| TZ / XCO / SHARE | none / none / n/a (re-open when Live) |
| taskId | `task_3fa3cfbb` |
| versionGate | `ok` |

**Cấm:** implement code ở TL · ERP.* · invent PhAssetCulvert* / list controller · invent product list mount P1 · Nav list `/cong` · bỏ `data-placeholder=1` · bind asset-types/road-assets P1 · POST/PUT/DELETE · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF · siblings · ph-net `road-routes`.

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-asset-culvert-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | **Giữ** hub placeholder tile `culvert` / LOOKUP `assetCulvert` «Cống» · alias hub-focus stub · **không** Live list P1 |
| Screens | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST deferred |
| In | 1 nút placeholder Text RO · LOOKUP `assetCulvert` · auth gate · public keep · std alias hub-focus |
| Out | Live GET/Write bind · list mount `/cong` · siblings · invent API · Kind B · DES-GRID · road-routes |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→list product | `/web-rmms-ph-asset-culvert` → `/cuc/tai-san/cong` | **rejected P1** — list deferred |
| B invent product | — | **cấm** |
| C hub-focus stub | `/web-rmms-ph-asset-culvert` = focus hub `culvert`/`assetCulvert` | **selected** — Design/SA GAP-PH-ROUTE-ALIAS |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-asset-culvert` | PH-STD · hub-focus stub · **no list mount** |
| hub | `/cuc/tai-san` | PH-HUB · tile `culvert` / LOOKUP `assetCulvert` · **giữ** placeholder |
| list | `/cuc/tai-san/cong` | PH-LIST · **deferred** · Dev **cấm** mount P1 |
| twin.hub | `/hoat-dong/tai-san` | PH-HUB-TWIN · cùng nút nếu hàng có · giữ placeholder |
| twin.list | `/hoat-dong/tai-san/cong` | PH-LIST-TWIN · deferred |
| auth | `/dang-nhap?next=/cuc/tai-san` | PH-AUTH · next= hub (không list) |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng slug này |

## 3. FormMode ↔ API (Placeholder · no Live P1)

| Mode | Zone | API |
|------|------|-----|
| hub tile | PH-HUB / PH-HUB-TWIN | — LOOKUP labels only |
| hub placeholder | assetCulvert | — **giữ** `data-placeholder=1` · **cấm** Nav |
| std alias | PH-STD | — hub-focus · no list |
| auth | PH-AUTH | session · `/dang-nhap?next=/cuc/tai-san` |
| list/search | PH-LIST | **OUT P1** · cite only GET `integration/asset-types` · GET `asset/road-assets` · **cấm** bind |
| write | — | **OUT** · **cấm** POST/PUT/DELETE P1 |

## 4. PackKind N/A (Kind B §2a — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** · no list P1 |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | no form dirty · errors = toast/`useAlert` · **cấm** native |
| T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 | **N/A** | Live list/detail **deferred** P1 |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 · T-BE-RO-01 | **N/A** | no Live bind · no invent PhAssetCulvert* · migration skip |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 · T-QA-LIST-01 | **N/A** | no CRUD / filter / Live list P1 |
| T-UI-RPT-* · T-UI-MAP-01 · T-UI-AI-* · T-UI-CAM-* | **N/A** | packKind hub placeholder only |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB (+ twin): tile `culvert` / LOOKUP `assetCulvert` **giữ** `data-placeholder=1` + placeholder Text · **cấm** Nav `/cong` · **cấm** siblings · **≠** road-routes |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-asset-culvert` = **hub-focus stub** (focus culvert/assetCulvert) · **cấm** mount product list `/cong` · GAP-PH-ROUTE-ALIAS closed as hub-focus |
| T-UI-PLACE-01 | Dev | T-UI-HUB-01 | `/agent-dev` | Placeholder dòng phụ Text RO giữ nguyên · **cấm** fake list rows · **cấm** mock road-assets UI |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token trên hub protected → replace `/dang-nhap?next=/cuc/tai-san` · giữ public `/cuc` + hotline |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-HUB-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone hub · **cấm** ERP Modal/Slideout · **cấm** DES-GRID |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate hub · **không** invent PhAssetCulvert permission |
| T-BE-NONE-01 | Dev | — | `/agent-dev` | **Không** HTTP Live P1 · **cấm** bind asset-types / road-assets · **cấm** invent controller · **cấm** Web BFF · **cấm** ERP.* · cite-only OK in comments/docs |
| T-QA-HUB-01 | QA | Dev PASS | `/agent-qa` | mfeStdUrl hub-focus: 1 nút · placeholder còn · **không** Nav list · auth next hub · PNG zones PH-00/HUB/STD/AUTH/PUBLIC · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-HUB-01 | `/agent-qa` | Label/type phone hub theo `typography-analy-qa` · LOOKUP parity |
| T-QA-TAB-01 | QA | T-QA-HUB-01 | `/agent-qa` | Tab/focus tile→placeholder (no trap) · **không** require list focus |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · Asset hub / CucPublic | invent hub routes · mount deferred list |
| Labels | `useFormOptions()` / LOOKUP_STATIC `assetCulvert` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | **none P1** · cite Asset/Integration only | bind Live · invent PhAssetCulvert* · ERP.* · Web BFF · gán mã type |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |

## 7. implement.wire

1. Verify/edit Asset hub (`/cuc/tai-san` + twin): `culvert`/`assetCulvert` — **giữ** `data-placeholder=1` · **không** Nav `/cong`.  
2. Mount alias `/web-rmms-ph-asset-culvert` → hub-focus (scroll/highlight nút) · **không** list page.  
3. Auth: no token on protected hub → `/dang-nhap?next=/cuc/tai-san`.  
4. **Không** client GET asset-types / road-assets / invent list.  
5. **Cấm** wire siblings / ph-net `road-routes` trên slug này.

## 8. implement.state

- Tile/placeholder local only.  
- Auth: `next` = hub path.  
- **Không** list query · **không** form dirty · **không** write mutation.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions` (`assetCulvert`) only.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (Placeholder)  
- **Cấm** `/erp-filter-form` · invent PhAssetCulvert* · ERP.* · Live list bind · gán mã asset-types

## 11. Open → Dev / later BE

- GAP-PH-ROUTE-ALIAS — Dev: hub-focus stub · **cấm** list mount P1  
- GAP-PH-ASSET-TYPE-CODE / LIST-API — **open** → BE/SA re-pass trước Live (no invent / no bind P1)  
- GAP-PH-DOMAIN-MAP — **closed** ownership slug→asset · reopen when Live  
- NOTE-≠-PH-NET / NOTE-SIBLING / NOTE-SCOPE — **CLOSED** (Out)

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B / Live list N/A ghi rõ | PASS |
| route_confirm hub-focus stub (autoApprove) | PASS |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_3fa3cfbb`

## Next

- `/agent-dev` · implement/`web-rmms-ph-asset-culvert.md` · e2e **chỉ** `/agent-qa*`
