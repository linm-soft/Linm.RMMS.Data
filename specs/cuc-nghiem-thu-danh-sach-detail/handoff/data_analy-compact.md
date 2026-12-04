# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:29:53.000Z
taskId: task_29587222

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD / Sửa / scores / media)
- formPattern: N/A (sheet RO hide-null)
- mfe / be: BY-URL `/cuc/nghiem-thu/danh-sach/:id` → AcceptDetailPage · BE `Linm.RMMS.WebService` Patrol · BFF catch-all `patrol/nghiem-thu/{id}`
- toolbar: **cấm** invent export / Kind B / edit chrome (web không có)
- open questions: none on live path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết nghiệm thu | Text | LOOKUP accept.detailTitle |
| navBack | (list) | BackButton | → acceptListBase |
| loading | Đang tải… | Progress | LOOKUP loading |
| empty/retry | Không tìm thấy… | EmptyChrome/Button | PH-10 · detailMiss |
| field.code | Mã | Text RO | hide-null |
| field.template | Mẫu | Text RO | label\|\|type |
| field.route | Tuyến | Text RO | |
| field.km | KM | Text RO | chainage |
| field.status/result | Trạng thái / Kết quả | Text RO | |
| field.resultNote | Ghi chú kết quả | Text RO | |
| field.times | Ngày / Bắt đầu / Kết thúc | DateText RO | ICT |
| field.assignee/zone | Người / Khu | Text RO | name\|\|code |
| field.fieldInfo/note | Hiện trường / Ghi chú | Text RO | |

## Screens / zones (ids only)
- PH-10 · `#sc-cuc-nghiem-thu-danh-sach-detail` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/nghiem-thu/{id}
- OUT: invent path · CRUD · scores/media UI · list GET on detail · ERP · mfeStdUrl
- sibling pending_confirm: hoat-dong-nghiem-thu-danh-sach-detail
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: GET refresh only · write=—

## UNCLEAR
- none on live `patrol/nghiem-thu/{id}`

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-nghiem-thu-danh-sach-detail.md
