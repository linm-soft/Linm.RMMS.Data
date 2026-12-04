# Handoff compact — design

schemaVersion: 1
feature: ai-asset-detect
packKind: list
featureClass: ai
role: design
status: await_confirm
skillVersion: 2026.09.05.03
workflowVersion: 2026.09.19.02
rulesVersion: 2026.11.27.1
writtenAt: 2026-11-27T17:10:00.000Z
changeScope: edit_page
taskId: task_456ab0c4
design_confirm: pending (autoApprove=OFF · board Approve)
real_view_parity: v1

## Decisions
- changeScope: edit_page · analy hash skip (contentHash 48ebba7d… · skill/schema khớp) · **0** re-scan demo
- versionGate: rules 2026.09.06.1 → 2026.11.27.1 · autopilot regen design · analy kept_stale
- DES-D-01 S-MAP nền = VN clip `@rmms/gis-clip` · `VnClipBasemapChips variant=select` Mặc định|Vệ tinh · **cấm** OSM/Esri tile public
- DES-D-02 mfeStdUrl :9301 (`start:std --port 9301`) · route alias `/ai-vision/ai-asset-detect` = `/ai-kd/phat-hien-ts` (GAP-QA-STD-01 → Dev)
- DES-D-03 title 18px < 22px (T-UD-BUG-15) · **0 badge** AI/P1 chrome
- DES-D-04 filter bar chỉ field + 🔍 cuối mép phải · «Xóa lọc» → Zone B (T-UD-BUG-16)
- formPattern: Kind D Slideout 2-col footer-only · Confirm/Dismiss/Miss Modal · Map Kind F · LeaveConfirmModal
- mfe: Linm.Web.RMMS.AiVision · be: Linm.RMMS.WebService (cấm ERP.*) · hostInfer Linm.RMMS.Vision · cấm YOLO class «mất»
- control-map §5 / API / schema: **không đổi**

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| search | Tìm | SearchInput | filter bar |
| routeId | Tuyến | SearchInput | road-route |
| assetClass | Loại TS | Dropdown | 8 · no «mất» |
| status | TT | Dropdown | Draft/Confirmed/Dismissed |
| fromDate/toDate | Kỳ | Date | detectedAt |
| missOnly | Chỉ mất | Checkbox | |
| imageFileId | Frame | FileUpload | FileService guid |
| expectedAssetId | TS kỳ vọng | SearchInput | miss |
| missWindowMin | N phút | Number | miss |
| assetTypeCode | Confirm type | SearchInput | asset-type |
| clipStyle | Nền bản đồ | Select (VnClipBasemapChips) | default\|sat · NEW map UI |

## Screens / zones (ids only)
- S-LIST · S-FORM · S-MOD-CONFIRM/DISMISS/MISS · S-MAP · S-FEED · S-LEAVE
- DES-GRID-A B FILTER C0–C3 C2a D F H Z · DES-MAP-F · **DES-MAP-F-BASEMAP** · DES-MOD-MISS · DES-LEAVE
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/ai-asset-detect/ui/prototype/ai-asset-detect-list-prototype.html
- peerStdUrl=http://localhost:9301/ai-vision
- mfeStdUrl=http://localhost:9301/ai-vision/ai-asset-detect
- formPattern=Slideout · data-form-cols=2 · shared_grid_example=v1 · real_view_parity=v1
- Grid AC=yes · Leave=LeaveConfirmModal · filter=LinErpListFilterBar (0 action button)
- devSlash: list=/agent-dev · detect=/agent-dev-ai-detect · map=/agent-dev-oms-map

## API / tasks (ids only)
- GET/POST/PUT/DELETE api/v1/ai-vision/asset-candidates
- POST …/detect-assets · nearby · confirm · dismiss
- files web-bff/api/v1/files/* · miss→ POST /api/v1/incident/incidents
- GIS clip basemap via BFF (`@rmms/gis-*` alias · `webpack.gis-map-alias.js`) · OSRM self-host `VITE_OSRM_URL`
- Dev delta: DES-D-01…04 · không API mới

## UNCLEAR
- Clip basemap BFF endpoint owner (GIS stack) — SA xác nhận khi chain tới
- dedupe 25 vs 10 m (SA · prior)

## Full paths (Read only if needed)
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/ai-asset-detect/ui/design.md (§ Delta this run)
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/ai-asset-detect/ui/prototype/ai-asset-detect-list-prototype.html
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/ai-asset-detect/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/ai-asset-detect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/ai-asset-detect-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/ai-asset-detect/STATUS.md
