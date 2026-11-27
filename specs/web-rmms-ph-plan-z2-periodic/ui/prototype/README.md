# Prototype — web-rmms-ph-plan-z2-periodic

| | |
|--|--|
| feature | `web-rmms-ph-plan-z2-periodic` |
| packKind | `list` |
| changeScope | `edit_page` |
| design_confirm | **approve** (autoApprove=ON · `task_c7d28a61`) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-periodic/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-periodic` |
| MFE | `Linm.Web.RMMS.Mobile` |
| demo | **N/A** · hash skip |

## Zones

- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-STD `/web-rmms-ph-plan-z2-periodic` hub-focus stub
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- PH-LIST `/cuc/ke-hoach/khu-2/dinh-ky` **deferred** (không fake)

## DoD wire

1 nút `planZone2`×`planPeriodic` · **giữ** `data-placeholder="1"` + LOOKUP `placeholder` · **cấm** Nav list P1.
