# PO requirement — bien-ban (list · native)

| | |
|---|---|
| feature | `bien-ban` |
| packKind | `list` |
| changeScope | `new_page` |
| lane | mobile · iOS + Android dual |
| title | Đề nghị biên bản |
| entry | home / Field → `/bien-ban` |
| demo | **N/A** · zones `BB-01` / `BB-07` (web SSOT) |
| ctx | `docs/context/features/bien-ban.md` (**created** từ peer `web-rmms-bien-ban.md` · GAP-F-BB-01 closed) |
| analy | confirmed · contentHash `sha256:bien-ban-analy-list-20261119a` · **cấm** re-scan demo |
| taskId | `task_e4e094a0` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| status | **done** |

## 1. Goal (1 action = 1 feature)

Native list **đề nghị biên bản hành lang** (`kind=hanh-lang`): search + cards + 2 CTA pills → child sheets · row → detail peer. Same Mobile.Bff as web `BienBanListPage` · **cấm** invent API / ERP.* / mfeStdUrl / sổ 07 / in-page create-detail.

## 2. Screens / zones

| Zone | Surface | AC |
|------|---------|-----|
| BB-01 | List page · LargeTitle «Đề nghị biên bản» · search · cards · empty/loading/error · guest gate | dual kit |
| BB-07 | CTA pills «Từ tuần đường» / «Từ tuần kiểm» | nav → child sheets |
| data-list-surface | `cards` | pressable card → detail |
| filter | search only · debounce 300ms | **không** status/route chip P1 |
| export | none | **cấm invent** |

### Card bind (§B real-data)

| uiField | controlHint | Source |
|---------|-------------|--------|
| row.code | Text title | GET `code` |
| row.status | Badge | GET + PETITION_STATUS lookup · fallback «Chưa phân loại» |
| row.kind | Text meta | kindOpt · prefer Hành lang |
| row.route | Text meta | GET `route` |
| row.km | Text meta | GET `kmText` |
| row.content | Text body | GET `content` truncate 120 |
| listEmpty | Empty | «Chưa có đề nghị hành lang» + hint create |
| listError / listLoading | Error / Loading | inline/toast · spinner |
| guestLogin | Button primary | → login |

## 3. Action tree (this turn only)

```
home / Field
└── bien-ban (/bien-ban)          ← THIS FEATURE
    ├── guest → login             ← chrome · không enqueue
    ├── search debounce           ← GET in-page
    ├── btnCreateTd               → bien-ban-td-new (enqueue)
    ├── btnCreateTk               → bien-ban-tk-new (enqueue)
    └── row press                 → bien-ban-detail (enqueue)
```

| feature | kind | enqueue |
|---------|------|---------|
| `bien-ban` | list | **this turn** |
| `bien-ban-td-new` | sheet | STATUS draft · riêng |
| `bien-ban-tk-new` | sheet | STATUS draft · riêng |
| `bien-ban-detail` | sheet | STATUS draft · riêng |

## 4. Device AC (HARD · dual)

| # | AC | iOS | Android |
|---|-----|-----|---------|
| AC-01 | Auth: guest thấy empty + «Đăng nhập» · authed load list | ✓ | ✓ |
| AC-02 | Title LargeTitle / nav «Đề nghị biên bản» · lookup key | ✓ | ✓ |
| AC-03 | Search debounce → `GET …/patrol/petitions?kind=hanh-lang&search=` | ✓ | ✓ |
| AC-04 | Cards bind §B · 0 items → empty · error → toast/inline · **cấm** fake rows | ✓ | ✓ |
| AC-05 | Pill TD → `/bien-ban/td/new` · Pill TK → `/bien-ban/tk/new` | ✓ | ✓ |
| AC-06 | Row press → `/bien-ban/:id` | ✓ | ✓ |
| AC-07 | Back → home/Field | ✓ | ✓ |
| AC-08 | Labels lookup/OMS · **cấm** hardcode VN ngoài key | ✓ | ✓ |
| AC-09 | **Không** export / status-route filter chips / POST trên list | ✓ | ✓ |
| AC-10 | Same BFF prefix `mobile-bff/api/v1` · DOMAIN Patrol · **cấm ERP.*** | ✓ | ✓ |

## 5. API contract (list only)

| Method | Path | Query |
|--------|------|-------|
| GET | `mobile-bff/api/v1/patrol/petitions` | `kind=hanh-lang` · `search` · `page=1` · `pageSize=50` |

**OUT on list:** POST petitions · GET by id · journal/finding · invent bien-ban · ERP.* · export · DELETE.

## 6. DoD / handoff Design

- [x] Screens BB-01 + BB-07 + Device AC dual
- [x] Action-tree 1 feature · children enqueue documented
- [x] CTX `bien-ban.md` created (GAP-F-BB-01)
- [x] changeScope=`new_page` · packKind=`list` · filter=search · export=none
- [ ] Design: dual pack + reviewUrl · kit map cards/search/pills · **cấm** invent filter chips / export
- [ ] SA: giữ Patrol petitions proxy · **cấm invent** / ERP
- [ ] Dev: implement dual · **không** form create/detail trên slug
- [ ] QA: e2e-qa-mobile (queued) · **cấm** yarn e2e ở PO

## 7. Open / GAP

| Id | Note | Owner next |
|----|------|------------|
| GAP-F-BB-01 | CTX created | **closed** |
| GAP-F-BB-02 | Export / filter chips P1 OUT | Design/Dev keep OUT |
| GAP-F-BB-03 | Child sheets riêng STATUS | TL enqueue |
| GAP-F-BB-04 | Sổ 07 lead = detail peer | detail only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:28:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-po-req-list-20261119a |
| analyHashCite | sha256:bien-ban-analy-list-20261119a |
| taskId | task_e4e094a0 |
| status | done |
| changeScope | new_page |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
