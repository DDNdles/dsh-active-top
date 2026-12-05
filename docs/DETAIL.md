![Left sidebar automatically floating projects with active conversations and active conversations themselves to the top, zero config out of the box](preview.svg)

## Highlights

- **Auto-float active projects**: Continuously observes running sessions, active subagents, pending approvals/questions, and current main-view focus, using DSH's native `workspaces.insertBefore` API to smoothly lift active projects to the top of the left sidebar across both grouped and nested tree layouts.
- **Keep active conversations first**: Automatically places active conversations at the top of their owning project and the flat list across both Updated and Manual sort modes without altering real session timestamps.
- **Zero-config & zero interference**: No extra settings tab or UI chrome—works out of the box with manually pinned chats kept first, running chats prioritized above focused idle chats, one-time auto-expand for collapsed active projects, and automatic drag-and-drop pause.
- **Zero-dependency lightweight design**: Pure client plugin with zero external dependencies and no build step; disabling or uninstalling removes all listeners and styles cleanly.
