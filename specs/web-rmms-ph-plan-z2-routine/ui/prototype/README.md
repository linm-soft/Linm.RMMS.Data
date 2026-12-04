# Prototype — web-rmms-ph-plan-z2-routine

Design gate: **prototype + reviewUrl** · `design_confirm=approve` (autoApprove=ON).
Repo confirm: user tick BE+UI trên `/qldb-workflow` Progress trước Dev (**không auto** · cấm ERP.*).

| | |
|--|--|
| Demo SSOT | **N/A** · hash skip |
| Title | Khu Quản lý đường bộ 2 — Bảo dưỡng thường xuyên |
| Pack kind | `list` · changeScope=`edit_page` |
| MFE | `Linm.Web.RMMS.Mobile` |
| Artifact | `ui/prototype/index.html` |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-routine` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST deferred (no fake) |
| DoD | `planZone2`×`planRoutine` · giữ `data-placeholder="1"` · cấm Nav list P1 |

Open **reviewUrl** in browser. Labels LOOKUP `web-rmms-activity` — cấm hardcode VN mới trên JSX.
