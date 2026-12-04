# Team lead — Task — web-rmms-ph-map

> Status: **done** · task `task_d804b4cc` · role `team_lead` · packKind=`map`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T05:30:00.000Z`  
> autoApprove=ON · route_confirm=**A** (giữ product + std đã chốt SA/Design)  
> **Cấm** implement product code ở role này · **cấm** e2e / yarn build / start:std

| | |
|--|--|
| Feature | `web-rmms-ph-map` |
| Title | Bản đồ số & tra cứu thông tin (phone Map RO) |
| Role | `team_lead` |
| changeScope | `edit_page` |
| formType / packKind | `map` |
| formPattern | Mobile Map(+tra cứu RO) Full phone ≤430 · **N/A** ERP Kind B · **no write/draw P1** |
| Leave | true — dirty search → `LeaveConfirmModal` · **cấm** `window.alert`/`confirm` |
| Grid AC / DES-GRID / filterBar | **N/A** |
| Report AC | **N/A** |
| demo | **N/A** |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| design_confirm | `approve` (autoApprove) |
| solution_confirm | `approve` (autoApprove) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP **Gis** · **cấm ERP.*** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** web-bff · **cấm** invent `PhMap*` |
| productRoute | `/cuc/ban-do-so` |
| mfeStdRoute | `/web-rmms-ph-map` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html` |
| **devSlash** | **`/agent-dev-oms-map`** (HARD — **cấm** `/agent-dev` thay map) |
| next role | `/agent-dev-oms-map` · roleOnly stop sau TL (**GAP-PKT-ROLE-01**) |

## Notes

- changeScope=`edit_page` · control-hint + real-data **exists** → TL full (không chỉ data-analy).
- Hub: **1 nút** `/cuc/thong-tin` `map`/`mapSub` → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · **cấm** `/ban-do`.
- `/hoat-dong`: no-op · Auth `next=/cuc/ban-do-so` · public `/cuc` + hotline giữ.
- Live GET only (API-01…07) · entity/migration/Step 4b: **none**.
- Gates SA: TZ=`n/a` · XCO=`get_only` · SHARE=`tenant_keep`.
- Labels: `useFormOptions` / LOOKUP_STATIC `web-rmms-cuc-public` · **cấm** hardcode KIND_LABEL.
- Peer GIS chrome: reuse MFE GIS stack (`mfe-map-gis-stack` / `gis-mfe-map-standard`) · **cấm** OSM.org / Esri / Google CDN chip trên MFE.

## route_confirm (autoApprove)

| Option | Path | Chọn |
|--------|------|------|
| A | product `/cuc/ban-do-so` · std `/web-rmms-ph-map` | **✅ chốt** |
| B | (alt) `/cuc/bds` | không |
| C | URL mới user | không |

`source.routes` = A. Dev wires `paths.map` ↔ product alias (**GAP-PH-ROUTE-ALIAS** resolved SA).

## Screens / zones (cite Design)

PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD · Leave  
Inventory: hub.map · navBack · title · search · map.host · basemap/legend · emptyError · pin.popup · auth.gate · leave

## FormType pack — `map` (§2b)

| Task id | Role | devSlash | deps | DoD (tóm tắt) |
|---------|------|----------|------|----------------|
| **T-UI-MAP-01** | Dev | `/agent-dev-oms-map` | T-BE-GIS-01 (wire) | Full-page phone Map ≤430 · zones PH-* · hub 1 nút → `/cuc/ban-do-so` · Live Leaflet/clip basemap · search geojson · pin RO popup · basemap/legend local · Auth gate · **OMS R1–R11 + R-UX** · **cấm** OSM.org CDN · **cấm** write/draw P1 · **cấm** Kind B list template |
| **T-UI-MAP-FORM-01** | Dev | `/agent-dev-oms-map` | T-UI-MAP-01 | Attribute **RO** popup only (no save/draw P1) · dirty **search** → `LeaveConfirmModal` · **cấm** `window.alert`/`confirm` · **GAP-DEV-LEAVE-01** / **GAP-TL-LEAVE-01** |
| **T-UI-LEAVE-01** | Dev | `/agent-dev-oms-map` | T-UI-MAP-01 | `useFormLeaveGuard` / LeaveConfirm trên dirty search + back hub · toast no native alert · `/implement-show-leave-confirm` |
| **T-UI-UX-01** | Dev | `/agent-dev-oms-map` | — | `dev-ui-ux-constitution` P1–7 · empty/error toast · title/aria basemap chips · **GAP-DEV-UX-01** |
| **T-UI-RESP-01** | Dev | `/dev-web-responsive` + `/dev-ui-review` | T-UI-MAP-01 | Phone-first ≤430 · verify 1280/768/375 không shrink map host · **GAP-DEV-UX-RESP-*** |
| **T-BE-GIS-01** | Dev | `/agent-dev-oms-map` | — | **Wire only** Live GET: `gis/geojson/all` · `tuyen-duong` · `incidents` · `gis/layers` · `gis/tiles/…` · opt `basemap-config` · opt `asset/road-assets/{id}` · **cấm** invent endpoint/entity · **cấm ERP.*** · Mobile.Bff only |
| **T-PERM-01** | Dev | `/agent-dev-oms-map` | T-BE-GIS-01 | Permission codes map view/search (tenant_keep) · unauth → `/dang-nhap?next=` |
| **T-QA-MAP-01** | QA | `/agent-qa*` | Dev done | Live map smoke R1–R11 · hub nav · search · popup RO · Leave dirty · Auth next · **0** native alert · e2eQa queued — **chỉ** QA chạy e2e/start:std |

**N/A (cấm paste):** T-UI-LIST-* · T-UI-FILTER-* · T-UI-RPT-* · T-BE-CRUD · DES-GRID · LinErpListFilterBar · draw/save CRUD.

## ssot.reuse

| Layer | Reuse | Cấm |
|-------|-------|-----|
| Map | MFE GIS shared (`attachVnClipBasemap` / peer `web-rmms-gis`) · OMS helpers | OSM.org · invent PhMap* · clone pager/grid |
| Leave | `LeaveConfirmModal` · leave-guard hooks | `window.alert`/`confirm` |
| Labels | LOOKUP_STATIC `web-rmms-cuc-public` | KIND_LABEL hardcode |
| Auth | existing dang-nhap + `next=` | custom login page |
| BFF | Mobile.Bff Gis proxy | web-bff · ERP.* |

## implement.wire

| UI zone | API | Notes |
|---------|-----|-------|
| map.host | GET `…/gis/tiles/{layer}/{z}/{x}/{y}.pbf` + layers | clip VN fill · fitVnClipMap |
| overlays | GET `…/gis/geojson/all` · `tuyen-duong` · opt `incidents` | `?search=` |
| focus | GET `…/asset/road-assets/{id}` | `?focus=` marker RO |
| basemap | local chips · opt `basemap-config` | **cấm** OSM/Esri DTO chip MFE |
| hub.map | nav only | → `/cuc/ban-do-so` |
| auth.gate | session | next= product path |
| leave | client | dirty search only |

## implement.state

- Map host: Leaflet state · layer groups · search query · focus id · basemap local.
- Dirty: search text ≠ initial → LeaveConfirm on back/nav.
- **No** draw/edit geometry store P1.

## source.routes (confirmed)

```json
{
  "product": ["/cuc/ban-do-so"],
  "mfeStd": ["/web-rmms-ph-map"],
  "hub": ["/cuc/thong-tin"],
  "peer": ["/web-rmms-gis"],
  "authNext": "/cuc/ban-do-so"
}
```

## Skills (Dev MUST load)

1. `/agent-dev-oms-map` — R1–R11 + R-UX + R-LEAVE  
2. `dev-ui-ux-constitution` · `/dev-web-responsive` · `/dev-ui-review`  
3. `/implement-show-leave-confirm`  
4. MFE GIS: `mfe-map-gis-stack` / `gis-mfe-map-standard` / `mfe-gis-live-ssot`  
5. Prior compact: `handoff/sa-compact.md` · `design-compact.md` · full chỉ khi UNCLEAR

## DoD (TL)

- [x] route_confirm A · source.routes chốt  
- [x] formType=`map` pack đủ T-* (§2b) + Leave + RESP · **GAP-TL-FORMTYPE-01** clear  
- [x] devSlash=`/agent-dev-oms-map` · **GAP-TL-DEV-ASSIGN-01** clear  
- [x] ssot.reuse + wire + state · **cấm** Kind B list template  
- [x] Leave Modal trên dirty · **GAP-TL-LEAVE-01** clear  
- [x] DES-GRID/filter/report **N/A** documented  
- [x] compact `handoff/team_lead-compact.md` · STATUS → confirmed · next=dev pending  

## Full paths

- design: `specs/web-rmms-ph-map/ui/design.md`  
- solution: `specs/web-rmms-ph-map/be/solution-discovery.md`  
- control-hint: `specs/_data-analy/features/web-rmms-ph-map-control-hint.md`  
- real-data: `specs/_data-analy/features/web-rmms-ph-map-real-data.md`  
- STATUS: `specs/web-rmms-ph-map/STATUS.md`  
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
