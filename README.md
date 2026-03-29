# React Migration Readiness Original MVP

The original React 19 + Vite variant of the same healthcare care-coordination workspace, preserved so the earlier loading behavior can still be studied against the stabilized React sibling.

## What this workspace is

The fictional product is **Boston Triage CareOps**.
It simulates a logged-in operator workspace used during a healthcare modernization effort, where a care-operations or release-desk user needs to:

- review a live queue of cases
- apply shared filters
- inspect the selected case
- refresh a fake endpoint
- observe how the activity log reacts across the same shared store

This repo keeps the **original React MVP reference** available as a learning artifact.

## Why this repo still exists

It still matters because the UI story is close to the stabilized React and Angular versions, but the original effect/callback relationship produced a noisier first-screen experience.

That makes this repo useful for explaining:
- how a React implementation can look close at the surface while behaving differently on first load
- why the stabilized React sibling exists
- why framework comparisons need true behavioral tracing, not only visual similarity

## What the operator sees first

### 1. Ribbon header
The top ribbon includes:
- product identity: **Boston Triage CareOps**
- current date and time
- framework label: **React 19 original MVP reference**
- action buttons such as **Refresh endpoint** and **Clear log from parent**
- summary counters in one row
- logged-in operator identity on the right

### 2. Filters panel
The filters area is collapsible for the same reason as the other repos: the queue is the primary operational surface, and the controls should stay available without always dominating the screen.

### 3. Patient workflow queue
This is the main reactive list area. In this original variant, it is also the place where the first-load behavior difference becomes more noticeable.

### 4. Selected care case
The selected detail panel stays close to the stabilized React and Angular versions so the comparison remains meaningful.

### 5. Operator activity log
The activity log helps make the earlier behavior easier to inspect after the fact.

## What migration readiness means here

Even in the original React variant, migration readiness is still expressed through behavior:
- filters, counters, queue selection, and detail panels react to one shared store
- a reviewer can trace what changed after each action
- the same healthcare modernization story stays close enough to compare across frameworks

The difference is that this repo preserves the earlier React behavior instead of hiding it.

## What to study here specifically

Compared with the stabilized React repo, pay special attention to:
- the first-screen loading experience
- how refresh and initial load affect the UI
- how the activity log reflects repeated endpoint interactions
- how a small change in effect/callback structure can change the user experience without changing the overall business story

## React concepts still demonstrated

- Context + reducer shared state
- derived values for counters and visibility
- `useRef`
- `useImperativeHandle`
- composition through props/children

## Suggested code reading order

1. `src/store/HelpdeskContext.tsx`
2. `src/components/TicketFilters.tsx`
3. `src/components/TicketList.tsx`
4. `src/components/TicketDetail.tsx`
5. `src/components/ActionLog.tsx`
6. `src/components/SlotCard.tsx`
7. `src/App.tsx`

## Suggested UI walkthrough

1. Load this repo and observe the first-screen behavior.
2. Compare it with the stabilized React repo.
3. Expand the filters panel.
4. Change status and search criteria.
5. Watch the queue and counters react.
6. Refresh the fake endpoint again.
7. Inspect the activity log for the sequence of events.

## Key comparison with the stabilized React repo

- stabilized React repo: cleaner first-screen behavior
- original React repo: preserved reference for the earlier loading/effect behavior

That difference is part of the learning value, not something being hidden.

## Run locally

```bash
npm install
npm run dev
```
