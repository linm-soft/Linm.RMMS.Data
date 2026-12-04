# Control hint — phat-hien (hub · `/phat-hien`)

| | |
|---|---|
| feature | `phat-hien` |
| title | Phiếu phát hiện |
| kind | `hub` |
| packKind đề xuất | `hub` (entry resolve active Tuần kiểm → list · **cấm** typed Kind A–G / erp-form-context · **cấm** gộp list/form sibling) |
| changeScope | `new_page` (native greenfield · web `FindingEntryPage` SSOT · BY-URL hub) |
| status | **done** |
| taskId | `task_52a881f3` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `TK-02` |
| ctx | **MISSING** `docs/context/features/phat-hien.md` — cite peer `web-rmms-cam-finding.md` · `FindingEntryPage.tsx` · PO tạo CTX slug native |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileC/FindingEntryPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/phat-hien` · hub |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `FindingEntryPage` · `GET /patrol/sessions` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T01:42:00.000Z` |
| thisAction | **Hub entry Phiếu phát hiện** only · GET active inspect session · replace → `/phat-hien/:sessionId` (+ optional `?status=`) · empty → CTA «Về tuần kiểm» · **không** list findings / form / detail trên slug này |
| parent | Field / home · peer tuần kiểm (`/tuan-kiem`) mở đợt trước |
| peer | `phat-hien-session` · `phat-hien-moi` · `phat-hien-review` · `phat-hien-sua` · `phat-hien-detail` · `web-rmms-cam-finding` (web done) — **không** overwrite |

**Cấm:** invent `api/v1/phat-hien` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD new_page · ship mock session · hardcode sessionId · fake GPS · gộp FIND-L/F/D vào hub · Excel/export toolbar.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`phat-hien-bff-endpoints.md`](phat-hien-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`phat-hien-real-data.md`](phat-hien-real-data.md) | 6b bind §A–§F |
| [`phat-hien-action-tree.md`](phat-hien-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub entry | `TK-02` · `data-des-id=TK-02` | resolve session · loading / empty / error |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | forward `?status=` query **chỉ** khi redirect list · **không** chip bar trên hub |
| — | Toolbar | `toolbar: none` | title shell «Phiếu phát hiện» · **không** reload icon riêng |
| — | Toolbar export | `export: none` | pack hub · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX peer + live API) | Surface |
|----|------------------------|---------------------------|---------|
| GAP-MOB-PH-NAV-01 | native stub / chưa route | Dual hub `/phat-hien` · back → home/Field | entry |
| GAP-MOB-PH-SCR-01 | Web `TK-02` resolve | Dual Design pack + reviewUrl | screen |
| GAP-MOB-PH-API-01 | Web GET `patrol/sessions?status=Đang tuần&audience=self` | Native cùng Mobile.Bff proxy | data |
| GAP-MOB-PH-ACT-01 | find `patrolType=Tuần kiểm` → replace list | enqueue child `phat-hien-session` (+ deeper sheets) | nav |
| GAP-MOB-PH-KIT-01 | loading / empty / error + CTA | Native kit dual · **cấm** raw alert | hub |
| GAP-MOB-PH-CTX-01 | CTX slug MISSING | PO tạo `phat-hien.md` từ peer cam-finding | docs |

## UI control — như thế nào

Màn `TK-02` = title «Phiếu phát hiện» + load GET sessions · nếu có đợt Tuần kiểm active → **replace** navigate `/phat-hien/:sessionId` (giữ `?status=` nếu có) · không đợt → empty + CTA «Về tuần kiểm» → `/tuan-kiem` · lỗi mạng → error · guest → login.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Phiếu phát hiện» · lookup `phatHien.hub.title` |
| listLoading | Loading | indicator | «Đang tải…» |
| listError | Text error | inline / toast | message từ API · **cấm** fake |
| emptyNoSession | Empty | empty state | «Chưa có đợt» + hint «Mở đợt tuần kiểm trước khi lập phiếu.» |
| btnToInspect | Button primary block | primary | «Về tuần kiểm» → `/tuan-kiem` |
| guestGate | Empty + CTA | empty + primary | «Đăng nhập…» → login |
| export / filter chips | — | **OUT** | hub **không** |

## Fields (`TK-02` — dual copy via lookup / OMS)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | * | lookup | `phatHien.hub.title` |
| loading | Đang tải… | Loading | | local | while GET |
| emptyTitle | Chưa có đợt | Empty | | 0 inspect active | — |
| emptyHint | Mở đợt tuần kiểm trước khi lập phiếu. | Text | | local | — |
| btnToInspect | Về tuần kiểm | Button primary | * if empty | nav | → peer `tuan-kiem` |
| errorText | (message) | Text error | | catch | **cấm** mock |
| guestLogin | Đăng nhập | Button primary | * if !auth | nav | → login |
| Excel / export | — | **OUT** | | — | **cấm invent** |
| session picker list | — | **OUT P1** | | — | web = first match inspect · **cấm** invent multi-pick UI |

## Không có trên slug `phat-hien` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Finding list FIND-L | peer `phat-hien-session` |
| Create / edit form FIND-F | peer `phat-hien-moi` / `phat-hien-sua` |
| Detail FIND-D | peer `phat-hien-detail` |
| Journal review | peer `phat-hien-review` |
| Start / end patrol session | peer `tuan-kiem` |
| POST/PUT findings · capture media | child sheets |
| Excel / export / DELETE session | web hub **không** |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `TK-02` | hub entry | LargeTitle + scroll |
| `.loading` | loading | indicator |
| `.empty` + primary | empty + CTA | empty + `LinmPrimaryButton` |
| `.error` | error | inline / toast |
| guest gate | auth empty | primary login |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | hub resolve only · GPS = child form |
| Camera | n/a | child moi/sua |
| Offline | yes | GET fail → error · **hub vẫn mở** · CTA tuần kiểm vẫn tap được |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer sessions GET |
| Query forward | yes | `?status=` từ deep link → list URL |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-ctrl-hub-20261120a |
| status | done |
| taskId | task_52a881f3 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
