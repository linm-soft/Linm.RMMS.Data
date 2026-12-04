# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
writtenAt: 2026-11-13T20:13:29.239Z
taskId: task_788ad4d7

## Decisions
- changeScope: edit_page
- formPattern: N/A (hub/nav · no ERP Kind B · no master form)
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- activity_hub=six: `/cuc/dbvn` + `/hoat-dong` = 6 rows + sub · no asset row on hub
- Menu tờ: M1 `/cuc` · M2 `/cuc/thong-tin` · M4 `/cuc/duong-day-nong` · asset `/cuc/tai-san` · map `/ban-do` · mail `/phan-anh`
- Inner actions: placeholder only · cấm deep `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` (và `/ban-do`/`/phan-anh` từ ô trong child)
- Children: ke-hoach (4 khu + 3 việc) · tuan · nghiem-thu · thien-tai(+sub) · atgt(+sub) · bao-cao (6 no sub)
- Labels: useFormOptions()/LOOKUP_STATIC · header media files · cấm JPEG tờ nền
- Out: thay `/trang-chu` · phan-quyen/time-line · invent flow · sub «Sổ nhật ký đã có»/«Mở đợt…»
- filterBar: N/A
- open: GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-DOMAIN-MAP-LAYOUT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| door.* | info/work/hot | Button/Nav | `/cuc` |
| hub.6 | plan…report+sub | Button/Nav | no asset row |
| asset.6+search | asset* | Tile/Placeholder | no deep list |
| info.map/works | map/works | Nav | menu tờ |
| hot.mail | mail | Nav | menu tờ → `/phan-anh` |
| child hubs | plan/patrol/nt/… | Placeholder chrome | đúng nhãn/sub |
| auth.gate | login | Button | next=/cuc/dbvn |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT
- sheets: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-layout

## API / tasks (ids only)
- Auth: login/session · optional GET auth/profile
- Cite peers only · layout slug no invent CRUD
- real-data §A+§B PASS · §D map cite · §E chrome PASS

## UNCLEAR
- GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-DOMAIN-MAP-LAYOUT · UNCLEAR-CATALOG-PATH

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-layout.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
