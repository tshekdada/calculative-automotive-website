# Components

- `ui/` contains accessible, reusable primitives without business knowledge.
- `layout/` contains shared composition such as future headers and footers.

Feature-specific components belong inside their feature module. Components are
Server Components by default; add `use client` only at the smallest interactive
boundary.
