# Handoff compact — po

schemaVersion: 1
feature: luu-tru
packKind: list
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:54:12.000Z
taskId: task_2cc6cbc7
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native `/luu-tru` · BY-URL OfflineQueuePage · peer chrome)
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- thisAction: List Dữ liệu lưu trữ only · sync = replay 2xx-only clear · **cấm** gộp check-in/incident form
- peer: reuse patrol-offline / web-rmms-offline APIs+DTO · **cấm** fork · **cấm** overwrite peer analy
- mfe/be: native_dual · BFF mobile-bff/api/v1 · BE Patrol+Integration · **cấm** ERP.* · **cấm** invent GET queue
- Step 4b: N/A
- open questions: none (incident P2: có incidentBody → POST · thiếu = keep)

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE · SEG · BANNER · CARD · empty · NAV sync
- route `/luu-tru` · alias `/offline` → same surface
- peerStdUrl= — (cấm mfeStdUrl) · reviewUrl= (Design sau)
- Pattern=List · FormMode=none · child sheets=none

## controlHint (ids)
navBack · title · syncBtn · syncingLbl · segCheckIn · segIncident · offlineBanner · card.* · empty · guestGate · toast.* · payload.* (sessionId+wire) · entry homeTile/meOffline/patrolQuick

## API / tasks (ids only)
- list/badge: local · **cấm** GET
- POST patrol/sessions/{sessionId}/check-ins (primary)
- POST integration/sync/offline-batch (receipt after OK)
- POST incident/incidents (P2 when body)
- map: none · export: none · Step 4b: N/A

## Device AC (ids)
AC-D-01..11 · AC-T-01 · AC-F-01..09 (offline keep · toast no alert · dual · guest · entry)

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
- next: /agent-design-mobile
