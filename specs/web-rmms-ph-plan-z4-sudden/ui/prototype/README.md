# Prototype — web-rmms-ph-plan-z4-sudden

| | |
|--|--|
| Status | **ready** · `design_confirm=approve` (autoApprove=ON · `task_981bc8cb`) |
| Artifact | `ui/prototype/index.html` |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| Title | Khu Quản lý đường bộ 4 — Sửa chữa đột xuất |
| Pack kind | `list` · changeScope=`edit_page` |
| MFE | `Linm.Web.RMMS.Mobile` |
| Demo SSOT | **N/A** · hash skip · **cấm** re-scan |

## Zones (ids)

- PH-00 phone430 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN **deferred** (không fake rows)

## DoD wire

- 1 nút: `planZone4` × `planEmergency` · giữ `data-placeholder="1"` + «Chưa có màn hình.»
- **cấm** Nav list P1 · **cấm** map literal `emergency` → AllowedWorkTypes
- Meta optional: `data-feature=web-rmms-ph-plan-z4-sudden` · focus `planZone4Sudden`
