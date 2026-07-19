# Component system

The public site is built from reusable, mobile-first components aligned with
`docs/03-design-specification.md`. Components are Server Components by default;
client boundaries are limited to UI that requires browser state.

## Layout

- `Container`: the shared 1280px responsive content boundary.
- `Section`: standard vertical rhythm with default, muted, and dark tones.
- `SiteHeader`: sticky desktop navigation and contact actions.
- `MobileNavigation`: focus-trapped sheet with Escape, backdrop, and route-close
  behaviour.
- `SiteFooter`: CMS-driven contact, business, social, and legal details.
- `Breadcrumbs`: semantic breadcrumb navigation.

## UI primitives

- `Button` and `ButtonLink`: primary, secondary, ghost, WhatsApp, and quiet
  destructive variants, including loading and disabled states.
- `Badge`: status-safe labelled variants; colour is never the only signal.
- `Card`: the shared bordered surface.
- `Pagination`: numbered, linked pagination with previous/next semantics.

## Forms

- `TextField`, `TextareaField`, `SelectField`, and `CheckboxField`: persistent
  labels, required indicators, hints, errors, and accessible descriptions.
- `FormSection`, `FormErrorSummary`, and `SuccessPanel`: consistent form
  grouping and feedback.

Domain forms compose these controls; they should not duplicate field markup.

## Vehicle

- `VehicleCard`: the canonical card for homepage, catalogue, and related stock.
- `VehicleGrid`: responsive card layout.
- `VehicleStatusBadge` and `PriceDisplay`: shared status and price language.
- `VehicleGallery`: optimised images, thumbnails, keyboard controls, counter,
  and native-dialog lightbox.

Feature-specific page compositions remain inside their feature module. Do not
create page-only variants of these components.
