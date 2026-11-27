# Prototype — web-rmms-ph-patrol-road

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-road` |
| Title | Tuần đường |
| Pack kind | `list` |
| changeScope | `edit_page` |
| MFE | `Linm.Web.RMMS.Mobile` |
| Demo SSOT | **N/A** · hash skip |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| productRoute | `/cuc/tuan/tuan-duong` |
| design_confirm | **approve** (autoApprove=ON · `task_aca36150`) |

## Zones

PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC

## Boards

Hub wire · Twin hub · List loaded · Empty · Error toast · Search · Detail RO · Auth gate · Public keep

## Wire notes

- Hub `/cuc/tuan` hàng `road`: LOOKUP `patrolRoad`+`patrolRoadSub` · **bỏ** placeholder · Nav → list
- Twin `/hoat-dong/tuan` nếu hàng có
- Live cite: `GET …/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` (+ detail RO)
- Alias std → product list · **cấm** invent PhPatrolRoad* · **cấm** Kind B · **cấm** write · **cấm** alert
