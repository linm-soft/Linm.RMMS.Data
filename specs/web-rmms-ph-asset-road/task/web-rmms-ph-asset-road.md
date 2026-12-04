# Team lead — Task — web-rmms-ph-asset-road

> Status: **confirmed** · `task_b380b196` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T05:25:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-road` |
| Title | PH asset-road — Tuyến đường · hub placeholder (no Live list P1) |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = phone hub placeholder** — **≠** Kind B Modal/Slideout · **≠** Live list |
| changeScope | `edit_page` · **cấm** `new_page`+Asset · 1 nút hub `road`/`assetRoad` only |
| formPattern | Mobile ≤430 · hub placeholder · no write · no Live bind P1 |
| formType pack | Phone hub placeholder · §2a Kind B Grid/filter/CRUD T-* = **N/A** · list T-* = **deferred** |
| DES-GRID / LinErpListFilterBar | **N/A** phone hub · AC-L1…L6 |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · Asset/Integration **cite only** · **cấm ERP.*** · **cấm Web BFF** · **cấm invent PhAssetRoad*** · **cấm** gán mã asset-types |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-road` |
| mfeStdRoute | alias `/web-rmms-ph-asset-road` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/tuyen` **deferred P1** |
| twinHub / twinList | `/hoat-dong/tai-san` · `/hoat-dong/tai-san/tuyen` **deferred** |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **none** · Step 4b **skip** |
| TZ / XCO / SHARE | n/a / n/a / n/a (P1) · reopen khi Live |
| taskId | `task_b380b196` |
| versionGate | `ok` |

**Cấm:** implement code ở TL · ERP.* · invent `PhAssetRoad*` · invent list route Live · Nav `/tuyen` P1 · fake list · gán mã type · POST/PUT/DELETE · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF · siblings · copy ph-net `road-routes`.

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-asset-road-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | Giữ hub tile `road`/`assetRoad` placeholder (+ twin) · alias hub-focus stub · auth next= · **không** Live list P1 |
| Screens | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST(+twin) **deferred** |
| In | 1 nút hub · `data-placeholder=1` + dòng «Chưa có màn hình.» · LOOKUP `web-rmms-activity` · public `/cuc`+hotline giữ · twin hub nếu hàng có |
| Out | Nav `/tuyen` · fake list · Live GET bind · write · invent PhAssetRoad* · Kind B · DES-GRID · siblings · ph-net `road-routes` |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→hub-focus | `/web-rmms-ph-asset-road` → focus hub `/cuc/tai-san` (tile `road`) | **selected** — Design GAP-PH-ROUTE-ALIAS · Dev stub · **cấm** mở `/tuyen` |
| B alias→product list | `/cuc/tai-san/tuyen` | **cấm P1** — GAP-PH-LIST-API open |
| C invent product | — | **cấm** |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-asset-road` | mfeStdRoute / mfeStdUrl · **hub-focus stub** |
| hub | `/cuc/tai-san` | PH-HUB · AssetHub `road`/`assetRoad` · **giữ** placeholder |
| list | `/cuc/tai-san/tuyen` | PH-LIST · **deferred** · **cấm** Dev mở P1 |
| twin.hub | `/hoat-dong/tai-san` | PH-HUB-TWIN · cùng nút nếu hàng có |
| twin.list | `/hoat-dong/tai-san/tuyen` | PH-LIST-TWIN · deferred |
| auth | `/dang-nhap?next=/cuc/tai-san` | PH-AUTH · khi gate hub |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng asset-road |

## 3. FormMode ↔ API (Placeholder · Live none P1)

| Mode | Zone | API |
|------|------|-----|
| hub placeholder | PH-HUB / PH-HUB-TWIN | — (**giữ** `data-placeholder=1` · **cấm** Nav `/tuyen`) |
| alias stub | PH-STD | — (hub-focus · no list mount) |
| list | PH-LIST | **OUT P1** · cite only GET `mobile-bff/api/v1/asset/road-assets` · GET `…/integration/asset-types` |
| auth | PH-AUTH | session · `/dang-nhap?next=` |
| write | — | **OUT** · **cấm** POST/PUT/DELETE |

## 4. PackKind N/A (Kind B §2a + list deferred — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** hub |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | no dirty · errors = toast/`useAlert` · **cấm** native |
| T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 | **deferred** | GAP-PH-LIST-API · **cấm** fake list / mở `/tuyen` P1 |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 | **N/A** | API mới = none · migration skip · **cấm** invent PhAssetRoad* |
| T-BE-RO-01 Live bind | **N/A P1** | cite only · **cấm** client GET bind · **cấm** gán mã type |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 | **N/A** | không CRUD / filter bar |
| T-QA-LIST-01 Live rows | **deferred** | no Live list P1 |
| T-UI-RPT-* · T-UI-MAP-01 · T-UI-AI-* · T-UI-CAM-* | **N/A** | packKind hub placeholder only |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB (+ twin): tile `road` / LOOKUP `assetRoad` · **giữ** `data-placeholder=1` + placeholder text · **cấm** Nav `/tuyen` · 1 nút only · LOOKUP `web-rmms-activity` · **cấm** siblings |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-asset-road` = **hub-focus stub** → `/cuc/tai-san` (focus tile) · **cấm** mount list `/tuyen` · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token (khi gate) → replace `/dang-nhap?next=/cuc/tai-san` · giữ public `/cuc` + hotline |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-HUB-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone hub placeholder · AC-L1…L6 · **cấm** ERP Modal/Slideout · **cấm** fake list |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate hub khi cần · **không** invent PhAssetRoad permission |
| T-BE-GUARD-01 | Dev | — | `/agent-dev` | **Không** Live client GET · **cấm** invent PhAssetRoad* · **cấm** Web BFF · **cấm** ERP.* · **cấm** gán mã asset-types · write OUT · cite-only nearest APIs |
| T-QA-HUB-01 | QA | Dev PASS | `/agent-qa` | Live mfeStdUrl: hub placeholder còn · no Nav `/tuyen` · alias hub-focus · auth next · PNG zones PH-HUB/PH-STD · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-HUB-01 | `/agent-qa` | Label/type phone hub theo `typography-analy-qa` |
| T-QA-TAB-01 | QA | T-QA-HUB-01 | `/agent-qa` | Tab/focus hub tile · no trap · không list focus P1 |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · AssetHub / CucPublic | invent hub routes · mở `/tuyen` |
| Labels | `useFormOptions()` / LOOKUP_STATIC `web-rmms-activity` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | cite Asset `road-assets` + Integration `asset-types` only | Live bind P1 · invent PhAssetRoad* · ERP.* · Web BFF · gán mã |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |
| Peer | — | copy ph-net `road-routes` · asset-list Live wire |

## 7. implement.wire

1. Edit AssetHub (`/cuc/tai-san` + twin `/hoat-dong/tai-san`): tile `road`/`assetRoad` · **giữ** `data-placeholder=1` + placeholder · **không** navigate `/tuyen`.  
2. Mount alias `/web-rmms-ph-asset-road` → hub-focus stub (focus hub tile) · **không** list page.  
3. Auth gate: no token → `/dang-nhap?next=/cuc/tai-san` (khi shell yêu cầu).  
4. **Cấm** client Live GET · **cấm** invent PhAssetRoad* · **cấm** siblings · **cấm** ph-net `road-routes`.

## 8. implement.state

- Hub: placeholder flag + text visible · no Nav handler to `/tuyen`.  
- Alias: resolves to hub focus · no list mount.  
- Auth: `next` query on login redirect.  
- **Không** list query store · **không** write mutation · **không** type-code invent.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions('web-rmms-activity')` only.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (placeholder)  
- **Cấm** `/erp-filter-form` · invent PhAssetRoad* · ERP.* · Live list wire · gán mã type

## 11. Open → Dev

- GAP-PH-ROUTE-ALIAS — Dev hub-focus stub (Design chốt)  
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API — **open** tới Live · **cấm** gán mã · **cấm** mở `/tuyen` P1  
- GAP-PH-DOMAIN-MAP — **closed** SA · ownership Asset · Live deferred  
- NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE — **CLOSED** (Out)

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-road-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-road-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-road/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B/list N/A|deferred ghi rõ | PASS |
| route_confirm alias→hub-focus | PASS (autoApprove) |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_b380b196`

## Next

- `/agent-dev` · implement/`web-rmms-ph-asset-road.md` · e2e **chỉ** `/agent-qa*`
