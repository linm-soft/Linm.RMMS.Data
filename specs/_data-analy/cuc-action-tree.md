# Action tree — cuc (Public hub)

| | |
|---|---|
| feature | `cuc` |
| owner | **this pack** · Public home · `#sc-cuc` · `LAY-M1` |
| parent | shell / deep-link `/cuc` |
| web | `PublicHomePage.tsx` · route `/cuc` |
| kind | `hub` |
| taskId | `task_45f9bd09` |

## Tree

```
cuc                              ← kind=hub · LAY-M1 · owner · this turn
├── cuc-thong-tin                ← door «Thông tin…» · auth gate · enqueue
│   ├── cuc-mang-luoi            ← (InfoHub — **không** enqueue từ hub cuc)
│   ├── cuc-tai-san              ← (InfoHub — **không** enqueue từ hub cuc)
│   └── cuc-ban-do-so            ← (InfoHub — **không** enqueue từ hub cuc)
├── cuc-dbvn                     ← door «Hoạt động QL/BT» · auth gate · enqueue
├── cuc-duong-day-nong           ← door «Đường dây nóng» · public · enqueue/reuse
└── (shell-tabs / brand chrome)  ← shared_kit · **cấm** enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc` | shell | Public hub | `/cuc` · `LAY-M1` · `cuc-public-home` | hub | shared_action owner | — | SkyLayout + 3 doors | entry | **this turn** `task_45f9bd09` |
| `cuc-thong-tin` | `cuc` | Door info | `publicCucPaths.info` · `/cuc/thong-tin` | hub | unique | — | door blue + road icon | hub doors | **pending_confirm** |
| `cuc-dbvn` | `cuc` | Door work | `publicCucPaths.work` · `/cuc/dbvn` | hub | unique | — | door green + SafetyGear + Lock | hub doors | **pending_confirm** |
| `cuc-duong-day-nong` | `cuc` | Door hot | `publicCucPaths.hotline` · `/cuc/duong-day-nong` | sheet | unique | analy done | door red + PhoneWhite | hub doors | **pending_confirm** (không auto start) |
| `dang-nhap` | — | Auth gate | `login` / `infoLogin` next= | sheet | reuse | `dang-nhap` | — | guest info/work | **không** (auth chrome · reuse) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Brand logo / org / mark / map stage | display chrome · không màn mới |
| Door chevron | chrome |
| ShellTabBar / ActivityWave | `shared_kit` shell |
| Lock icon trên doorWork | caption visual |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-thong-tin` | pending_confirm | Info hub URL-MAP · **cấm** start trong role này |
| `cuc-dbvn` | pending_confirm | Staff hub URL-MAP |
| `cuc-duong-day-nong` | pending_confirm | analy artifacts already done · pipeline tiếp theo riêng |

## Cấm enqueue từ hub `cuc`

| Control / child | Why |
|-----------------|-----|
| `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` | không có trên PublicHome — thuộc `cuc-thong-tin` |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| Invent duty / summary tiles | không có trên web home |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** 3 door → pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:49:42.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
