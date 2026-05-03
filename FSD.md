# Feature-Sliced Design In This Project

This frontend now follows a practical `Feature-Sliced Design (FSD)` structure.

## Goals

- organize code by business meaning, not by file type
- make growth predictable as the meeting assistant gains more flows
- keep imports directional so dependencies stay easy to reason about
- expose stable public APIs from each slice

## Layer Map

### `src/app`

Application bootstrap and global concerns:

- React entry composition
- global styles
- root application shell

### `src/pages`

Route-level screens composed from widgets and lower layers.

Current page:

- `meeting`

### `src/widgets`

Large UI blocks that assemble features and entities for a screen.

Current widget:

- `meeting-dashboard`

### `src/features`

User actions and business interactions.

Current feature:

- `meeting-session/toggle-recording`

### `src/entities`

Core business concepts and their presentation.

Current entities:

- `meeting`
- `transcript`

### `src/shared`

Reusable, domain-agnostic building blocks.

Current shared modules:

- `ui/panel`
- `ui/badge`
- `ui/page`

## Import Rules

The dependency direction is top to bottom:

`app -> pages -> widgets -> features -> entities -> shared`

Rules used in this repository:

- a layer can import from the same layer only through a slice public API when practical
- a layer can import only from lower layers
- `shared` cannot import from business layers
- `entities` should not know about page or widget composition
- `features` should hold interaction logic, not global layout concerns

## Slice Conventions

Each slice uses a small public API:

- `index.ts` exports what other slices are allowed to consume
- `ui/` contains React components
- `model/` contains types, hooks, and state logic

This project keeps the structure intentionally light. FSD is a tool for boundaries, not folder ceremony.

## Current Project Tree

```text
src/
  app/
    App.tsx
    styles/
      index.css
  pages/
    meeting/
      index.ts
      ui/
        MeetingPage.tsx
  widgets/
    meeting-dashboard/
      index.ts
      ui/
        MeetingDashboard.tsx
  features/
    meeting-session/
      toggle-recording/
        index.ts
        model/
          useRecordingSession.ts
        ui/
          RecordingButton.tsx
  entities/
    meeting/
      index.ts
      model/
        meeting.ts
      ui/
        MeetingStatus.tsx
    transcript/
      index.ts
      model/
        transcript.ts
      ui/
        TranscriptPanel.tsx
  shared/
    ui/
      badge/
        Badge.tsx
      page/
        Page.tsx
      panel/
        Panel.tsx
```

## How To Extend It

When adding new functionality:

1. put route screens in `pages`
2. put large composed sections in `widgets`
3. put user actions in `features`
4. put core business concepts in `entities`
5. put generic primitives in `shared`

Examples:

- meeting summary generation: `features/meeting-summary/generate-summary`
- participant information: `entities/participant`
- transcript insights sidebar: `widgets/transcript-insights`

## Notes For This Repo

- the old Vite starter UI was removed
- the meeting screen is now the primary application entry
- imports use the `@` alias mapped to `src`

