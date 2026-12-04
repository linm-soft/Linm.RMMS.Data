# Context — phat-hien

| Field | Value |
|-------|-------|
| feature | `phat-hien` |
| title | Phiếu phát hiện (hub) |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` · dual iOS + Android |
| route | `/phat-hien` · resolve → `/phat-hien/:sessionId` |
| mfe | — (native · **cấm** mfeStdUrl) |
| be | `Linm.RMMS.WebService` · Patrol · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` |
| demo | **N/A** · zone web `TK-02` |
| webSSOT | `FindingEntryPage.tsx` · BY-URL `/phat-hien` |
| peer | `web-rmms-cam-finding` (web FIND-* done · cite) · `tuan-kiem` (mở đợt) |
| children | `phat-hien-session` · `phat-hien-moi` · `phat-hien-review` · `phat-hien-sua` · `phat-hien-detail` |
| createdBy | po · task_3eeece0b · from peer `web-rmms-cam-finding.md` + analy hub |
| gapClosed | GAP-MOB-PH-CTX-01 |

## Mục tiêu

Hub entry **Phiếu phát hiện**: GET active Tuần kiểm session (self) → **replace** list `/phat-hien/:sessionId` (forward `?status=` nếu có) · empty → CTA «Về tuần kiểm» · guest → login. **Không** list/form/detail findings trên slug hub.

## Screens (this feature)

| id | route | page |
|----|-------|------|
| TK-02 | `/phat-hien` | Hub resolve (FindingEntry parity) |

Children (enqueue riêng · **không** gộp): FIND-L session · FIND-F moi/sua · FIND-D detail · journal review.

## HARD

- `new_page` native hub only · **cấm** typed CRUD / invent `api/v1/phat-hien` · **cấm** ERP.* · **cấm** mfeStdUrl
- Filter / export / toolbar / in-page FIND-* = **OUT** trên hub
- Mock / hardcode sessionId khi BFF OK = **GAP-MOB-REAL-02**
- Open/close đợt = peer `tuan-kiem` · findings write = child sheets

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T02:01:14.203Z` |
