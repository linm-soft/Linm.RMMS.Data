# Feature context — nhat-ky

> **Slug:** `nhat-ky` · **Title:** Sổ nhật ký  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native greenfield)  
> **Demo:** N/A · web zone `data-des-id=TD-04`  
> **MFE (SSOT web):** `Linm.Web.RMMS.Mobile` · `JournalEntryPage` · **cấm** Asset/desktop MFE  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** · **cấm ERP.*** / Domains/Master  
> **BFF:** `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **cấm** web-bff / mfeStdUrl  
> **Product route:** `/nhat-ky`  
> **Queue:** `/agent-qldb-workflow-mobile` · task `task_d811ff86` · SwiftUI + Compose · same BFF  
> **BY-URL / URL-MAP:** hub · `JournalEntryPage` · `GET /patrol/sessions`

## 1. Mục tiêu

Hub entry «Sổ nhật ký»: resolve **ca tuần đường đang mở** của user → `replace` sang list dòng `/nhat-ky/:sessionId`. Không có ca → empty + CTA «Về tuần đường». **Không** list dòng / form / POST journal trên hub này.

| Vai (cite PLAN-3-VAI + peer cam-journal) | Trên hub này |
|------------------------------------------|--------------|
| Tuần đường | Resolve → session list (ghi ở siblings) |
| Tuần kiểm / QL_HAT / Nghiệm thu | Cùng resolve nếu có ca road · ghi dòng = sibling role-gate |
| Khác | Empty nếu không có ca active road |

## 2. Màn (SSOT code)

| Id | Route | File | Việc |
|----|-------|------|------|
| TD-04 | `/nhat-ky` | `JournalEntryPage.tsx` | GET sessions active self · pick `patrolType=Tuần đường` · redirect / empty |
| JL-02 | `/nhat-ky/:sessionId` | `JournalListPage.tsx` | **sibling** `nhat-ky-session` |
| JL-01 | `/nhat-ky/:sessionId/moi` · `…/:lineId` | `JournalFormPage.tsx` | **sibling** `nhat-ky-moi` / `nhat-ky-line` |

**Out:** invent hub controller · typed CRUD / FilterBar / export · gộp list/form vào hub · ERP.* · mfeStdUrl · demo-json fake session.

## 3. Nguồn SSOT

| Source | Path |
|--------|------|
| Web | `MFE-Source/…/WebRmmsMobileB/JournalEntryPage.tsx` |
| Paths | `WebRmmsMobileB/paths.ts` · `BASE=/nhat-ky` |
| API | `services/patrol/endpoint.ts` · `patrolSessionsEndpoint.getList` |
| Types | `PATROL_STATUS_ACTIVE` = `Đang tuần` · `PATROL_TYPE_ROAD` = `Tuần đường` |
| Delta vai | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` |
| Peer form/list | `web-rmms-cam-journal.md` · **cite · cấm overwrite** |
| Parent field | `tuan-duong.md` · CTA empty → `/tuan-duong` |
| Maps | `BY-URL.md` · `URL-MAP.md` |

## 4. API Live (hub only)

| Surface | Path |
|---------|------|
| Resolve ca | `GET patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` |
| Mobile BFF | `mobile-bff/api/v1` · proxy catch-all |
| Journal lines / POST / PUT | **OUT hub** · siblings |

## 5. HARD

| Rule | |
|------|--|
| packKind | `hub` · **cấm** treat as list/sheet CRUD |
| changeScope | `new_page` native · web page already live |
| Redirect | active road found → `nhat-ky-session` replace |
| Empty | no road active → «Chưa có ca» · CTA `/tuan-duong` |
| BE | ONLY RMMS.WebService + DOMAIN-MAP Patrol |
| Peer | ≠ `cong-viec-nhat-ky` (WO timeline) · ≠ report Kind E |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| writtenAt | 2026-11-20T00:53:16.000Z |
| taskId | task_d811ff86 |
| changeScope | new_page |
| contentHash | sha256:nhat-ky-ctx-20261120 |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T01:18:15.768Z` |
