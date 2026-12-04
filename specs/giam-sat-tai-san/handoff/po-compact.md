# Handoff compact — po

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:56:00.000Z
taskId: task_4526fedc
changeScope: new_page

## Decisions
- Goal: `/giam-sat/tai-san` hub dash Live GET `gis/summary-by-type` · dual chrome · guest/empty/error+Retry
- OUT: invent API · ERP · mfeStdUrl · CRUD · FilterBar/export · gộp AssetHub `tai-san`/`cuc-tai-san` · fake counts · map-on-slug · POST
- LABEL-01: client assetTypeLabel/icon map · cấm invent label API
- NAV-01: `tai-san-danh-sach`=done · `ban-do`=done → cite only · cấm re-enqueue
- PEER/CRUD/DATA: hub RO · Gis path only · ≠ road-assets summary primary

## Screens / zones (ids only)
- GSTS-00..07 · `#sc-supervise-asset-dash` · reviewUrl=Design next
- title «Thông tin tài sản» · segList/Map · total · typeRow → list?type= · guest → dang-nhap · back → giam-sat

## Action tree
- owner: giam-sat-tai-san (this)
- cite: tai-san-danh-sach · ban-do (STATUS done)
- no-enqueue: chrome total/loading/empty/retry · dang-nhap · AssetHub

## Device AC (slim)
- AUTH/LOAD/TOTAL/ROWS/NAV-TYPE/NAV-MAP/EMPTY/ERR/OFFLINE/DUAL/PEER/LEAVE

## Data bind
- §A/B: GET gis/summary-by-type · totalCount/sum · items type/count/assetCode
- prefix mobile-bff/api/v1 · sameMobile yes

## UNCLEAR
- none

## Full paths
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-real-data.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md
