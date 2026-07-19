# Design system

> Concrete values for this system — hex palette, Barlow/Inter font pairing, type
> scale, spacing, and component specifications — are defined in the approved
> [03-design-specification.md](03-design-specification.md). Semantic tokens
> below map onto that palette (e.g. `brand` → `navy-700 #1F4160`,
> `foreground` → `navy-900 #0F2438`, `background` → white). This document
> retains the governance rules.

## Principles

- Trustworthy: communicate condition, availability, and price without ambiguity.
- Practical: optimize for vehicle comparison and contact, not decoration.
- Accessible: WCAG 2.2 AA is a design constraint from the first component.
- Responsive: support mobile research as well as desktop comparison.
- Consistent: compose a small token and component vocabulary.

## Foundations

### Colour

Use semantic tokens rather than raw palette values:

| Token              | Purpose                            |
| ------------------ | ---------------------------------- |
| `background`       | Page canvas                        |
| `foreground`       | Primary text                       |
| `surface`          | Cards, panels, and raised content  |
| `muted`            | Secondary text                     |
| `border`           | Dividers and control outlines      |
| `brand`            | Primary action and brand emphasis  |
| `brand-foreground` | Content placed on the brand colour |

Add success, warning, danger, and focus tokens only after their contrast has
been verified in every supported theme. Never rely on colour alone for meaning.

### Typography

- Use a legible sans-serif interface family with robust system fallbacks.
- Maintain a restrained type scale with clear heading hierarchy.
- Body text should default to at least 16px with comfortable line height.
- Vehicle facts, identifiers, and prices must remain readable at narrow widths.

### Spacing and layout

Use a 4px base spacing scale. Prefer a consistent responsive container, clear
content hierarchy, and predictable grid gaps. Avoid fixed heights for
content-bearing components.

### Motion

Motion explains change and remains brief. Respect `prefers-reduced-motion`.
Critical information and actions never depend on animation.

## Core component inventory

### Primitives

- Button and link
- Text input, textarea, select, checkbox, and radio
- Form field, hint, error message, and error summary
- Badge and status indicator
- Card, divider, container, stack, cluster, and grid
- Dialog, sheet, menu, and disclosure where native HTML is insufficient
- Alert, skeleton, spinner, and empty state

### Marketplace patterns

- Vehicle card
- Vehicle status and price presentation
- Specification list
- Image gallery
- Inventory filter controls and active-filter summary
- Pagination
- Enquiry form
- Seller submission form
- Contact methods

Do not create marketplace components until their content, states, and acceptance
criteria are approved.

## Component states

Every interactive component defines default, hover, focus-visible, active,
disabled, loading, success, and error states as applicable. Data components also
define empty, partial, stale, and unavailable states.

## Accessibility requirements

- Prefer semantic HTML and native controls.
- Maintain a logical heading structure and landmark model.
- Provide persistent labels; placeholders are not labels.
- Put validation errors next to fields and summarize them at form level.
- Ensure focus is visible, ordered, and restored after overlays.
- Provide accessible names for icon-only controls.
- Test keyboard navigation, screen-reader announcements, zoom, contrast, and
  reduced motion.

## Content style

Use concise British English. Prefer concrete vehicle terminology, sentence case,
and action labels that describe the result. Never imply a vehicle is available,
reserved, warranted, or VAT-qualified unless that status is backed by data.

## Governance

Reusable primitives live in `src/components/ui`; feature-specific patterns stay
with their feature. New tokens or primitives require documented need,
accessibility review, visual states, and tests. A component catalogue should be
introduced when the first components are built.
