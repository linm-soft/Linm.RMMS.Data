# Prototype — web-rmms-ph-asset-bridge

Design gate: **prototype + reviewUrl** — autoApprove=ON → design_confirm=approve.

- Demo SSOT: **N/A** (hash skip · cấm re-scan)
- Title: Cầu
- Pack kind: `list` · changeScope=`edit_page` · hub placeholder P1
- MFE: `Linm.Web.RMMS.Mobile`
- Zones: PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- **reviewUrl:** `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-bridge/ui/prototype/index.html`
- **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-asset-bridge`
- Wire: tile `bridge` / LOOKUP `assetBridge` · **giữ** `data-placeholder=1` + placeholder · **cấm** Nav `/cau` · **cấm** fake list
