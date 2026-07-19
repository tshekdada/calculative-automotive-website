# Feature modules

Each marketplace capability owns its domain types, validation, use cases, data
access port, components, and tests. Initial modules:

- `inventory/` — vehicles, media, availability, filtering, and search
- `enquiries/` — buyer contact and vehicle enquiry workflow
- `sellers/` — sell-your-vehicle submissions

Modules must expose a small public API from `index.ts` when implemented. A
feature may import shared code from `@/lib` but must not reach into another
feature's internals.
