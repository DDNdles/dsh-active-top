![Left sidebar automatically floating projects with active conversations and active conversations themselves to the very top, paired with native DSH Settings controls](preview.svg)

## Highlights

- **Auto-float active projects**: Continuously observes running sessions, active subagents, pending approvals/questions, and current main-view focus, using DSH's native `workspaces.insertBefore` API to smoothly lift active projects to the top of the left sidebar across both grouped and nested tree layouts.
- **Keep active conversations first**: Automatically places active conversations at the top of their owning project and the flat list across both Updated and Manual sort modes without altering real session timestamps.
- **Native settings & zero interference**: Choose priority strategy (Running first / Current first / Running only), one-time auto-expand for collapsed projects, unread-completion promotion, and pin-order preference right inside DeepSeek Harness Settings; auto-sorting pauses automatically while dragging.
- **Zero-dependency lightweight design**: Pure client UI plugin with zero external dependencies and no build step; disabling or uninstalling removes all listeners and styles cleanly.
