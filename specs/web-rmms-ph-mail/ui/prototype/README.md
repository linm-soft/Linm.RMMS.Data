# Prototype — web-rmms-ph-mail

Design gate: **prototype + reviewUrl** · autoApprove=ON → `design_confirm=approve`.

| | |
|--|--|
| Feature | `web-rmms-ph-mail` |
| Title | Gửi phản ánh, kiến nghị |
| Pack kind | `list` · phone List(+Detail RO) |
| changeScope | `edit_page` |
| MFE | `Linm.Web.RMMS.Mobile` |
| productRoute | `/cuc/kien-nghi` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html` |
| Demo SSOT | **N/A** · hash skip · **cấm** re-scan |

## Zones

PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC

## Notes

- Control = controlHint · LOOKUP `mail` · bỏ `wait` · **cấm** `/phan-anh`
- Live GET citizen-incidents list/detail RO · **cấm** mock SSOT / invent PhMail*
- DES-GRID / filterBar Kind B = **N/A** · create UI OUT P1
