# Prototype — web-rmms-ph-plan-z4-routine

| | |
|--|--|
| status | `confirmed` (autoApprove=ON · `design_confirm=approve`) |
| packKind | `list` · changeScope=`edit_page` |
| Title | Khu Quản lý đường bộ 4 — Bảo dưỡng thường xuyên |
| MFE | `Linm.Web.RMMS.Mobile` |
| Demo SSOT | **N/A** · hash skip |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-routine` |

## Zones (ids)

- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN — **deferred** (không fake list)

## DoD wire

- 1 nút: `planZone4` × `planRoutine` · **giữ** `data-placeholder="1"` + «Chưa có màn hình.»
- **cấm** Nav → `/cuc/ke-hoach/khu-4/bao-duong` P1
- Labels LOOKUP `web-rmms-activity` · **cấm** hardcode VN mới trên JSX
