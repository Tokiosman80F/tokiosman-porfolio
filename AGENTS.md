## Design system

- Whenever creating a component or page, use @DESIGN.md.
- DESIGN.md **follows the code**: the rendered implementation (`app/globals.css` `@theme` + existing markup) is the source of truth. If they disagree, match the code and update DESIGN.md.
- Migration status, decisions and known issues: @PROJECT_PROGRESS.md.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
