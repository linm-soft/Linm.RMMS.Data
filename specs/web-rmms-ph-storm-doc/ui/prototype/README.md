# Prototype — web-rmms-ph-storm-doc

Design gate: **prototype + reviewUrl** — autoApprove=ON → `design_confirm=approve` (`task_89690e68`).
Repo confirm: user tick BE+UI trên `/qldb-workflow` Progress trước Dev (**không auto** · cấm ERP.*).

- Demo SSOT: **N/A** · hash skip · **cấm** re-scan
- Title: Văn bản chỉ đạo
- Pack kind: `list` · changeScope=`edit_page`
- MFE: `Linm.Web.RMMS.Mobile`
- **reviewUrl:** `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html`
- **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-storm-doc`
- Zones: PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- Wire: hub row `doc` / LOOKUP `stormDoc`+`stormDocSub`+`placeholder` · **giữ** `data-placeholder=1` · **cấm** Nav list
