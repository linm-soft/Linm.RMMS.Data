# Handoff compact — po

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:20:00.000Z
taskId: task_0b089956
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web InfraDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet chart+rows · no submit · toolbar/export none)
- mfe / be: web `/cuc/:khuKey/ha-tang/:topic` · BFF/BE `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` · cấm ERP.* · cấm `/gis/ha-tang`
- DoD: mở sheet = GET chart+rows thật · dual empty/error/retry · ChartHost donut|bars
- chart kit: Design dual kit từ field `chart` · cấm type thứ 3 / invent API
- entry: cuc-khu InfraDashboard → cucPaths.infra
- topics: tuyen·van-phong·cau·ham·nut-giao·tdn·tmc·don-vi·quoc-lo·cao-toc·mat-cat
- sibling: cuc-khu / cuc-van-hanh pending_confirm · cấm auto start
- autoApprove ON · e2eQa queued QA only
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | GET |
| chartHost | Biểu đồ | ChartHost | donut\|bars · series[] |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | RO list |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / missing |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| navBack | back | BackButton | pop cuc-khu |

## Screens / zones (ids only)
- `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail`
- tabs: none · Pattern: Full sheet RO · Leave: N/A
- entry: cuc-khu tile topic (+ opt id)
- peerStdUrl: — · reviewUrl: Design `ui/prototype/{ios,android}/index.html`
- Grid/Report AC: N/A · Device AC: AC-SHT-01…10 · AC-OUT-01

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: `GET cuc/zones/{code}/infrastructure/{topic}` · MobileApiProxy → CucBoardController
- real-data §A/B: PASS · §D map none · §E none
- tasks: T-SHT-UI/SA/TL/DEV-IOS/DEV-AND/QA
- `devSlash`: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ha-tang.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/data_analy-compact.md
