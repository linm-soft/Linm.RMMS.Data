# Action tree — luu-tru

| | |
|---|---|
| feature | `luu-tru` |
| owner | **toi** / **me** (Hàng đợi mất sóng) · home tile Lưu trữ |
| reuse | **home** (tile) · **toi** (`#meOffline`) · patrol quick |
| demo | N/A · zones `DES-MOB-PAT-OFFLINE*` · peer `#sc-patrol-offline` |
| kind | `list` |
| changeScope | `new_page` |
| packKind | `list` |
| taskId | `task_a94bf7d8` |
| peer | `patrol-offline` · `web-rmms-offline` — share surface · queue slug = `luu-tru` |

## Tree

```
home
└── luu-tru                 ← tile Lưu trữ · go('luu-tru') · shared_action
toi / me
└── luu-tru                 ← Hàng đợi mất sóng · owner row · badge pending
patrol-home / quick
└── luu-tru                 ← quick «Lưu trữ» · reuse route
patrol-check-in (sibling)
└── enqueue → luu-tru       ← writer · persist sessionId+body
```

## Rows

| feature | parent | action | demoRel | kind | share | mapCite | usedOn |
|---------|--------|--------|---------|------|-------|---------|--------|
| `luu-tru` | `home` | Lưu trữ | DES-MOB-PAT-OFFLINE | list | shared_action | HubTile | home |
| `luu-tru` | `toi` | Hàng đợi mất sóng | DES-MOB-PAT-OFFLINE | list | shared_action (owner) | ListRow `#meOffline` | toi |
| `luu-tru` | patrol quick | Lưu trữ | DES-MOB-PAT-OFFLINE | list | shared_action | QuickAction | patrol |
| `luu-tru` | check-in writer | enqueue offline | local store | — | producer | SubmitCheckIn | payload full |

## Sync actions

| action | API | note |
|--------|-----|------|
| replay checkIn | `POST patrol/sessions/{id}/check-ins` | primary DoD |
| receipt | `POST integration/sync/offline-batch` | optional after OK |
| incident P2 | `POST incident/incidents` | P1 filter keep |
| list / badge | local | **cấm** GET |

## Enqueue

| feature | status |
|---------|--------|
| `luu-tru` | **owner** new_page native slug · reuse peer apply-checkins · **cấm** overwrite peer analy files |
