# Content Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the 8 remaining marketing/content routes (About Us, FAQs, three legal pages, Sell Your Vehicle, Contact Us, Request a Vehicle) so content entered in Sanity Studio actually renders on the site, with the three form pages showing fully-built, visually complete forms whose submission is stubbed pending a later Turnstile/Resend slice.

**Architecture:** Two new features (`features/content` for the `page` document type, `features/faqs` for `faqCategory`/`faq`) built with the same domain → Zod adapter → GROQ repository → cached server reader layering already used by `features/inventory` and `features/settings`. A new shared portable-text primitive (`src/lib/sanity/portable-text.ts` + a renderer component) replaces the ad hoc paragraph-only renderer duplicated in the vehicle detail page, and is reused by every new page. `features/settings` gains two new field groups (`sell*`, already schema'd in ADR 0005 but missing from the domain layer; `requestVehicle*`, entirely new). No new dependencies, no new environment variables — every form's `<form>` renders fully with the existing `TextField`/`SelectField`/`TextareaField`/`CheckboxField` components but its submit button is `disabled`.

**Tech Stack:** Next.js App Router, TypeScript, Zod, Sanity (`next-sanity`, Sanity Studio schemas), Vitest, Testing Library, Playwright.

## Global Constraints

- No new npm dependencies and no new environment variables (per the design spec's explicit scope boundary — Turnstile/Resend/file upload are a later slice).
- Every task leaves `npm run check` (format:check, lint, typecheck, test) and `npm run build` passing before its commit.
- Any task that edits a file under `src/sanity/schemas/` ends with `npm run typegen` and includes the regenerated `sanity.types.ts` in its commit.
- No invented client content. Every page falls back to either (a) nothing/an explicit "not yet published" message, or (b) text that is either the route's own nav label or verbatim copy already recorded in `docs/superpowers/specs/2026-07-20-calculative-automotive-rebrand-design.md` — never fabricated marketing claims.
- Legal-page routing is an explicit three-item allow-list, not an open CMS-driven slug — matches the project rule that route names stay in code.
- Follow the existing Zod-mapper convention exactly: array/object fields use `.nullish().transform((value) => value ?? fallback)`, not `.default(...)` — GROQ can return `null` for an empty reference, which `.default()` does not catch (see `src/features/settings/adapters/sanity/map-settings.ts`).

---

### Task 1: Shared portable-text primitive (types, Zod schemas, renderer component)

**Files:**

- Create: `src/lib/sanity/portable-text.ts`
- Test: `src/lib/sanity/portable-text.test.ts`
- Create: `src/components/content/portable-text.tsx`
- Test: `src/components/content/portable-text.test.tsx`

**Interfaces:**

- Produces: `PortableTextSpan`, `PortableTextLinkMark`, `PortableTextBlock`, `PortableTextImage`, `PortableTextNode`, `PortableTextContent` (types); `portableTextBlockSchema`, `portableTextImageSchema`, `portableTextContentSchema` (blocks + images, for `page.body`), `portableTextBlocksOnlySchema` (blocks only, for `faq.answer` / `siteSettings.sellProposition` / `siteSettings.requestIntro`) — all from `src/lib/sanity/portable-text.ts`. `PortableText` component (prop: `content: PortableTextContent`) from `src/components/content/portable-text.tsx`. Every later task that renders CMS rich text imports from these two files.

- [ ] **Step 1: Write the failing schema tests**

Create `src/lib/sanity/portable-text.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import {
  portableTextBlocksOnlySchema,
  portableTextContentSchema,
} from './portable-text'

describe('portableTextContentSchema', () => {
  it('parses a heading block, a paragraph with marks, and an image', () => {
    const result = portableTextContentSchema.parse([
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'Our story' }],
      },
      {
        _type: 'block',
        children: [
          { _type: 'span', text: 'quality', marks: ['strong'] },
          { _type: 'span', text: ' and care' },
        ],
      },
      {
        _type: 'image',
        url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
        alt: 'Our showroom',
      },
    ])

    expect(result).toHaveLength(3)
    expect(result[2]).toEqual({
      _type: 'image',
      url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
      alt: 'Our showroom',
    })
  })

  it('parses a link markDef alongside its span', () => {
    const result = portableTextContentSchema.parse([
      {
        _type: 'block',
        markDefs: [{ _key: 'a1', _type: 'link', href: '/contact-us' }],
        children: [{ _type: 'span', text: 'contact us', marks: ['a1'] }],
      },
    ])

    expect(result[0]).toMatchObject({
      markDefs: [{ _key: 'a1', _type: 'link', href: '/contact-us' }],
    })
  })

  it('defaults to an empty array for null or undefined', () => {
    expect(portableTextContentSchema.parse(null)).toEqual([])
    expect(portableTextContentSchema.parse(undefined)).toEqual([])
  })

  it('rejects an image block missing a URL', () => {
    expect(() =>
      portableTextContentSchema.parse([{ _type: 'image', alt: 'No URL' }]),
    ).toThrow()
  })
})

describe('portableTextBlocksOnlySchema', () => {
  it('parses blocks and rejects image nodes', () => {
    const result = portableTextBlocksOnlySchema.parse([
      { _type: 'block', children: [{ _type: 'span', text: 'Plain text.' }] },
    ])

    expect(result).toHaveLength(1)
    expect(() =>
      portableTextBlocksOnlySchema.parse([
        { _type: 'image', url: 'https://cdn.sanity.io/images/x/y/z.jpg' },
      ]),
    ).toThrow()
  })

  it('defaults to an empty array for null or undefined', () => {
    expect(portableTextBlocksOnlySchema.parse(null)).toEqual([])
    expect(portableTextBlocksOnlySchema.parse(undefined)).toEqual([])
  })
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run src/lib/sanity/portable-text.test.ts`
Expected: FAIL — `Cannot find module './portable-text'`.

- [ ] **Step 3: Implement the shared types and schemas**

Create `src/lib/sanity/portable-text.ts`:

```ts
import { z } from 'zod'

export type PortableTextSpan = Readonly<{
  _key?: string
  _type: 'span'
  text: string
  marks?: readonly string[]
}>

export type PortableTextLinkMark = Readonly<{
  _key: string
  _type: 'link'
  href: string
}>

export type PortableTextBlock = Readonly<{
  _key?: string
  _type: 'block'
  style?: 'normal' | 'h2' | 'h3'
  listItem?: 'bullet' | 'number'
  children?: readonly PortableTextSpan[]
  markDefs?: readonly PortableTextLinkMark[]
}>

export type PortableTextImage = Readonly<{
  _key?: string
  _type: 'image'
  url: string
  alt?: string
}>

export type PortableTextNode = PortableTextBlock | PortableTextImage
export type PortableTextContent = readonly PortableTextNode[]

const spanSchema = z.object({
  _key: z.string().optional(),
  _type: z.literal('span'),
  text: z.string(),
  marks: z.array(z.string()).optional(),
})

const linkMarkDefSchema = z.object({
  _key: z.string(),
  _type: z.literal('link'),
  href: z.string(),
})

export const portableTextBlockSchema = z.object({
  _key: z.string().optional(),
  _type: z.literal('block'),
  style: z.enum(['normal', 'h2', 'h3']).optional(),
  listItem: z.enum(['bullet', 'number']).optional(),
  children: z.array(spanSchema).optional(),
  markDefs: z.array(linkMarkDefSchema).optional(),
})

export const portableTextImageSchema = z.object({
  _key: z.string().optional(),
  _type: z.literal('image'),
  url: z.url(),
  alt: z.string().optional(),
})

export const portableTextContentSchema = z
  .array(
    z.discriminatedUnion('_type', [
      portableTextBlockSchema,
      portableTextImageSchema,
    ]),
  )
  .nullish()
  .transform((value) => value ?? [])

export const portableTextBlocksOnlySchema = z
  .array(portableTextBlockSchema)
  .nullish()
  .transform((value) => value ?? [])
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npx vitest run src/lib/sanity/portable-text.test.ts`
Expected: PASS, all 6 tests green.

- [ ] **Step 5: Write the failing renderer component tests**

Create `src/components/content/portable-text.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { PortableTextContent } from '@/lib/sanity/portable-text'

import { PortableText } from './portable-text'

describe('PortableText', () => {
  it('renders nothing for empty content', () => {
    const { container } = render(<PortableText content={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders headings and paragraphs', () => {
    const content: PortableTextContent = [
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'Our story' }],
      },
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'We source vehicles.' }],
      },
    ]

    render(<PortableText content={content} />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Our story' }),
    ).toBeInTheDocument()
    expect(screen.getByText('We source vehicles.')).toBeInTheDocument()
  })

  it('renders bold and italic marks', () => {
    const content: PortableTextContent = [
      {
        _type: 'block',
        children: [
          { _type: 'span', text: 'quality', marks: ['strong'] },
          { _type: 'span', text: ' and ' },
          { _type: 'span', text: 'trust', marks: ['em'] },
        ],
      },
    ]

    render(<PortableText content={content} />)

    expect(screen.getByText('quality').tagName).toBe('STRONG')
    expect(screen.getByText('trust').tagName).toBe('EM')
  })

  it('renders a link from a markDef', () => {
    const content: PortableTextContent = [
      {
        _type: 'block',
        markDefs: [{ _key: 'link1', _type: 'link', href: '/contact-us' }],
        children: [{ _type: 'span', text: 'contact us', marks: ['link1'] }],
      },
    ]

    render(<PortableText content={content} />)

    expect(screen.getByRole('link', { name: 'contact us' })).toHaveAttribute(
      'href',
      '/contact-us',
    )
  })

  it('groups consecutive bullet items into one list', () => {
    const content: PortableTextContent = [
      {
        _type: 'block',
        listItem: 'bullet',
        children: [{ _type: 'span', text: 'RoRo shipping' }],
      },
      {
        _type: 'block',
        listItem: 'bullet',
        children: [{ _type: 'span', text: 'Containerised shipping' }],
      },
    ]

    render(<PortableText content={content} />)

    const list = screen.getByRole('list')
    expect(list.tagName).toBe('UL')
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('starts a new list when the list type changes', () => {
    const content: PortableTextContent = [
      {
        _type: 'block',
        listItem: 'bullet',
        children: [{ _type: 'span', text: 'Bullet one' }],
      },
      {
        _type: 'block',
        listItem: 'number',
        children: [{ _type: 'span', text: 'Number one' }],
      },
    ]

    render(<PortableText content={content} />)

    expect(screen.getAllByRole('list')).toHaveLength(2)
  })

  it('renders an image with its alt text', () => {
    const content: PortableTextContent = [
      {
        _type: 'image',
        url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
        alt: 'Our showroom',
      },
    ]

    render(<PortableText content={content} />)

    expect(
      screen.getByRole('img', { name: 'Our showroom' }),
    ).toBeInTheDocument()
  })
})
```

- [ ] **Step 6: Run the tests to verify they fail**

Run: `npx vitest run src/components/content/portable-text.test.tsx`
Expected: FAIL — `Cannot find module './portable-text'`.

- [ ] **Step 7: Implement the renderer**

Create `src/components/content/portable-text.tsx`:

```tsx
import Image from 'next/image'
import type { ReactNode } from 'react'

import type {
  PortableTextBlock,
  PortableTextContent,
  PortableTextImage,
  PortableTextLinkMark,
  PortableTextNode,
  PortableTextSpan,
} from '@/lib/sanity/portable-text'

type PortableTextProps = Readonly<{
  content: PortableTextContent
}>

type Group =
  | Readonly<{
      type: 'list'
      listItem: 'bullet' | 'number'
      blocks: readonly PortableTextBlock[]
    }>
  | Readonly<{ type: 'node'; node: PortableTextNode }>

export function PortableText({ content }: PortableTextProps) {
  if (content.length === 0) return null

  const groups = groupListItems(content)

  return (
    <div className="space-y-4">
      {groups.map((group, index) =>
        group.type === 'list' ? (
          <ListGroup
            key={group.blocks[0]?._key ?? index}
            listItem={group.listItem}
            blocks={group.blocks}
          />
        ) : (
          <Node key={group.node._key ?? index} node={group.node} />
        ),
      )}
    </div>
  )
}

function groupListItems(content: PortableTextContent): readonly Group[] {
  const groups: Group[] = []

  for (const node of content) {
    const last = groups.at(-1)

    if (node._type === 'block' && node.listItem) {
      if (last?.type === 'list' && last.listItem === node.listItem) {
        groups[groups.length - 1] = { ...last, blocks: [...last.blocks, node] }
      } else {
        groups.push({ type: 'list', listItem: node.listItem, blocks: [node] })
      }
      continue
    }

    groups.push({ type: 'node', node })
  }

  return groups
}

function Node({ node }: { node: PortableTextNode }) {
  return node._type === 'image' ? (
    <ImageNode image={node} />
  ) : (
    <BlockNode block={node} />
  )
}

function BlockNode({ block }: { block: PortableTextBlock }) {
  const spans = (
    <Spans spans={block.children ?? []} markDefs={block.markDefs ?? []} />
  )

  if (block.style === 'h2') {
    return <h2 className="text-2xl font-semibold">{spans}</h2>
  }
  if (block.style === 'h3') {
    return <h3 className="text-xl font-semibold">{spans}</h3>
  }
  return <p>{spans}</p>
}

function ListGroup({
  blocks,
  listItem,
}: {
  listItem: 'bullet' | 'number'
  blocks: readonly PortableTextBlock[]
}) {
  const Tag = listItem === 'number' ? 'ol' : 'ul'

  return (
    <Tag
      className={
        listItem === 'number'
          ? 'list-decimal space-y-1 pl-5'
          : 'list-disc space-y-1 pl-5'
      }
    >
      {blocks.map((block, index) => (
        <li key={block._key ?? index}>
          <Spans spans={block.children ?? []} markDefs={block.markDefs ?? []} />
        </li>
      ))}
    </Tag>
  )
}

function ImageNode({ image }: { image: PortableTextImage }) {
  return (
    <div className="rounded-card relative aspect-video overflow-hidden bg-slate-100">
      <Image
        src={image.url}
        alt={image.alt ?? ''}
        fill
        sizes="(min-width: 768px) 700px, 100vw"
        className="object-cover"
      />
    </div>
  )
}

function Spans({
  markDefs,
  spans,
}: {
  spans: readonly PortableTextSpan[]
  markDefs: readonly PortableTextLinkMark[]
}) {
  return (
    <>
      {spans.map((span, index) => (
        <SpanNode key={span._key ?? index} span={span} markDefs={markDefs} />
      ))}
    </>
  )
}

function SpanNode({
  markDefs,
  span,
}: {
  span: PortableTextSpan
  markDefs: readonly PortableTextLinkMark[]
}) {
  let node: ReactNode = span.text

  if (span.marks?.includes('strong')) node = <strong>{node}</strong>
  if (span.marks?.includes('em')) node = <em>{node}</em>

  const linkMark = span.marks
    ?.map((mark) => markDefs.find((def) => def._key === mark))
    .find((def): def is PortableTextLinkMark => def !== undefined)

  if (linkMark) {
    node = (
      <a href={linkMark.href} className="text-navy-600 underline">
        {node}
      </a>
    )
  }

  return node
}
```

- [ ] **Step 8: Run the tests to verify they pass**

Run: `npx vitest run src/components/content/portable-text.test.tsx`
Expected: PASS, all 7 tests green.

- [ ] **Step 9: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass.

- [ ] **Step 10: Commit**

```bash
git add src/lib/sanity/portable-text.ts src/lib/sanity/portable-text.test.ts src/components/content/portable-text.tsx src/components/content/portable-text.test.tsx
git commit -m "feat: add a shared portable-text renderer

Supports headings, bold/italic, links, grouped lists, and inline
images — replaces the paragraph-only renderer duplicated per page.
Used by every content/FAQ/settings-driven rich text field."
```

---

### Task 2: `features/content` (the `page` document type) + link annotations on `page.body`

**Files:**

- Create: `src/features/content/domain/page.ts`
- Create: `src/features/content/domain/repository.ts`
- Create: `src/features/content/adapters/sanity/map-page.ts`
- Test: `src/features/content/adapters/sanity/map-page.test.ts`
- Create: `src/features/content/adapters/sanity/repository.ts`
- Test: `src/features/content/adapters/sanity/repository.test.ts`
- Modify: `src/sanity/schemas/page.ts` (add link annotation support to `body`)

**Interfaces:**

- Consumes: `PortableTextContent`, `portableTextContentSchema` (Task 1).
- Produces: `ContentPage` type (`{ title, slug, body: PortableTextContent, updatedAt?: string }`), `ContentRepository` type (`{ getPageBySlug(slug: string): Promise<ContentPage | null> }`), `createSanityContentRepository(fetch)`, `pageBySlugQuery` — consumed by Task 3 (About Us) and Task 4 (legal pages).

- [ ] **Step 1: Write the failing mapper tests**

Create `src/features/content/adapters/sanity/map-page.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import { parsePageDocument } from './map-page'

describe('parsePageDocument', () => {
  it('maps a page with a heading block and an image', () => {
    const page = parsePageDocument({
      title: 'About Us',
      slug: 'about-us',
      updatedAt: '2026-07-01T00:00:00Z',
      body: [
        {
          _type: 'block',
          style: 'h2',
          children: [{ _type: 'span', text: 'Our story' }],
        },
        {
          _type: 'image',
          url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
          alt: 'Our showroom',
        },
      ],
    })

    expect(page?.title).toBe('About Us')
    expect(page?.slug).toBe('about-us')
    expect(page?.updatedAt).toBe('2026-07-01T00:00:00Z')
    expect(page?.body).toHaveLength(2)
  })

  it('defaults body to an empty array when absent', () => {
    const page = parsePageDocument({
      title: 'Privacy Policy',
      slug: 'privacy-policy',
    })

    expect(page?.body).toEqual([])
    expect(page?.updatedAt).toBeUndefined()
  })

  it('returns null when the document is missing', () => {
    expect(parsePageDocument(null)).toBeNull()
    expect(parsePageDocument(undefined)).toBeNull()
  })
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run src/features/content/adapters/sanity/map-page.test.ts`
Expected: FAIL — `Cannot find module './map-page'`.

- [ ] **Step 3: Add the domain types**

Create `src/features/content/domain/page.ts`:

```ts
import type { PortableTextContent } from '@/lib/sanity/portable-text'

export type ContentPage = Readonly<{
  title: string
  slug: string
  body: PortableTextContent
  updatedAt?: string
}>
```

Create `src/features/content/domain/repository.ts`:

```ts
import type { ContentPage } from './page'

export type ContentRepository = Readonly<{
  getPageBySlug(slug: string): Promise<ContentPage | null>
}>
```

- [ ] **Step 4: Implement the mapper**

Create `src/features/content/adapters/sanity/map-page.ts`:

```ts
import { z } from 'zod'

import { portableTextContentSchema } from '@/lib/sanity/portable-text'

import type { ContentPage } from '../../domain/page'

const pageDocumentSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  body: portableTextContentSchema,
  updatedAt: z.string().optional(),
})

export function parsePageDocument(data: unknown): ContentPage | null {
  if (data === null || data === undefined) {
    return null
  }

  const document = pageDocumentSchema.parse(data)

  return {
    title: document.title,
    slug: document.slug,
    body: document.body,
    updatedAt: document.updatedAt,
  }
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run src/features/content/adapters/sanity/map-page.test.ts`
Expected: PASS, all 3 tests green.

- [ ] **Step 6: Write the failing repository tests**

Create `src/features/content/adapters/sanity/repository.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import { createSanityContentRepository } from './repository'

describe('createSanityContentRepository', () => {
  it('returns a page parsed into a domain model', async () => {
    const repository = createSanityContentRepository(async () => ({
      title: 'About Us',
      slug: 'about-us',
      body: [],
    }))

    const page = await repository.getPageBySlug('about-us')

    expect(page?.title).toBe('About Us')
  })

  it('returns null when no page matches the slug', async () => {
    const repository = createSanityContentRepository(async () => null)

    expect(await repository.getPageBySlug('missing')).toBeNull()
  })
})
```

- [ ] **Step 7: Run the tests to verify they fail**

Run: `npx vitest run src/features/content/adapters/sanity/repository.test.ts`
Expected: FAIL — `Cannot find module './repository'`.

- [ ] **Step 8: Implement the repository**

Create `src/features/content/adapters/sanity/repository.ts`:

```ts
import { defineQuery } from 'next-sanity'

import type { ContentRepository } from '../../domain/repository'
import { parsePageDocument } from './map-page'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

export const pageBySlugQuery = defineQuery(
  `*[_type == "page" && !(_id in path("drafts.**")) && slug.current == $slug][0]{
    title,
    "slug": slug.current,
    "updatedAt": _updatedAt,
    body[]{
      ...,
      _type == "image" => { "url": asset->url, "alt": alt }
    }
  }`,
)

export function createSanityContentRepository(
  fetch: SanityFetch,
): ContentRepository {
  return {
    async getPageBySlug(slug) {
      const document = await fetch(pageBySlugQuery, { slug })
      return parsePageDocument(document)
    },
  }
}
```

- [ ] **Step 9: Run the tests to verify they pass**

Run: `npx vitest run src/features/content/adapters/sanity/repository.test.ts`
Expected: PASS, both tests green.

- [ ] **Step 10: Add link support and restrict heading styles on the `page.body` schema field**

Sanity's default block type also offers H1, H4, and Quote styles, which the Task 1 renderer and Zod schema do not support (only `normal`/`h2`/`h3`) — restrict the Studio options to match, so an editor can never pick a style that would fail to parse.

In `src/sanity/schemas/page.ts`, change the `body` field's `of` array from:

```ts
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
          ],
        },
      ],
```

to:

```ts
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          marks: {
            annotations: [
              {
                type: 'object',
                name: 'link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
          ],
        },
      ],
```

- [ ] **Step 11: Regenerate Sanity types**

Run: `npm run typegen`
Expected: succeeds, `sanity.types.ts` is updated.

- [ ] **Step 12: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass.

- [ ] **Step 13: Commit**

```bash
git add src/features/content src/sanity/schemas/page.ts sanity.types.ts
git commit -m "feat: add the content feature for page-by-slug documents

Domain model, Zod adapter, and Sanity repository for the page
document type (About Us, legal pages). Also enables link annotations
on page.body so editors can add hyperlinks in rich text."
```

---

### Task 3: `server/content.ts` + the About Us page

**Files:**

- Create: `src/server/content.ts`
- Create: `src/app/(site)/about-us/page.tsx`
- Test: `tests/e2e/about-us.spec.ts`

**Interfaces:**

- Consumes: `ContentRepository`, `createSanityContentRepository` (Task 2); `PortableText` (Task 1); `getSiteSettings` (existing, `src/server/settings.ts`); `Container`, `Section`, `ButtonLink` (existing).
- Produces: `getContentRepository()` — reused by Task 4 (legal pages).

- [ ] **Step 1: Implement the cached reader**

Create `src/server/content.ts`:

```ts
import 'server-only'

import { createSanityContentRepository } from '@/features/content/adapters/sanity/repository'
import type { ContentRepository } from '@/features/content/domain/repository'
import { contentCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: ContentRepository | undefined

export function getContentRepository(): ContentRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityContentRepository((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [contentCacheTag] },
      }),
    )
  }

  return repository
}
```

- [ ] **Step 2: Write the failing e2e spec**

Create `tests/e2e/about-us.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

test.describe('About Us page', () => {
  test('serves the About Us page', async ({ page }) => {
    await page.goto('/about-us')

    await expect(
      page.getByRole('heading', { level: 1, name: 'About Us' }),
    ).toBeVisible()
  })

  test('offers CTAs to the catalogue and Contact Us', async ({ page }) => {
    await page.goto('/about-us')

    const main = page.getByRole('main')
    await expect(
      main.getByRole('link', { name: 'View Vehicles' }),
    ).toHaveAttribute('href', '/vehicles-for-sale')
    await expect(
      main.getByRole('link', { name: 'Contact Us' }),
    ).toHaveAttribute('href', '/contact-us')
  })
})
```

- [ ] **Step 3: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/about-us.spec.ts`
Expected: FAIL — `/about-us` doesn't exist yet, so the page 404s and neither the heading nor the CTA links are found.

- [ ] **Step 4: Build the About Us page**

Create `src/app/(site)/about-us/page.tsx`:

```tsx
import type { Metadata, Route } from 'next'
import Link from 'next/link'

import { PortableText } from '@/components/content/portable-text'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { getContentRepository } from '@/server/content'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'About Calculative Automotive — quality cars and trucks sourced from the UK for export to Southern Africa.',
  alternates: { canonical: '/about-us' },
}

export default async function AboutUsPage() {
  const [page, settings] = await Promise.all([
    getContentRepository().getPageBySlug('about-us'),
    getSiteSettings(),
  ])

  const facts = [
    settings?.addressLines && settings.addressLines.length > 0
      ? settings.addressLines.join(', ')
      : undefined,
    settings?.openingHours,
    settings?.vatNumber ? `VAT No ${settings.vatNumber}` : undefined,
    settings?.companyRegNumber
      ? `Company Reg No ${settings.companyRegNumber}`
      : undefined,
  ].filter((value): value is string => Boolean(value))

  return (
    <>
      <Section className="pb-8">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl">About Us</h1>
          {page ? (
            <div className="mt-6 max-w-3xl">
              <PortableText content={page.body} />
            </div>
          ) : (
            <p className="mt-6 max-w-2xl text-lg text-slate-600">
              We&rsquo;re putting the finishing touches on our story. In the
              meantime,{' '}
              <Link
                className="text-navy-600 underline"
                href={'/contact-us' as Route}
              >
                get in touch
              </Link>{' '}
              — we&rsquo;d love to help.
            </p>
          )}
        </Container>
      </Section>
      {facts.length > 0 ? (
        <Section tone="muted">
          <Container>
            <h2 className="text-2xl font-semibold">Company details</h2>
            <ul className="mt-4 space-y-2 text-slate-600">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
      <Section>
        <Container className="rounded-card border border-slate-200 bg-white p-6 text-center md:p-8">
          <h2 className="text-2xl font-semibold">
            Ready to find your next vehicle?
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/vehicles-for-sale">View Vehicles</ButtonLink>
            <ButtonLink href="/contact-us" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}
```

Note: this page's own CTA links to `/contact-us` (built in Task 10). `ButtonLink` casts its `href` internally, so this compiles and renders correctly regardless of task order — the link just 404s if clicked before Task 10 lands, which does not affect this task's own tests.

- [ ] **Step 5: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/about-us.spec.ts`
Expected: PASS, both tests green.

- [ ] **Step 6: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes `/about-us`.

- [ ] **Step 7: Commit**

```bash
git add src/server/content.ts "src/app/(site)/about-us" tests/e2e/about-us.spec.ts
git commit -m "feat: build the About Us page

Renders the page document by slug via the new content feature, with
a company-facts block from site settings and a graceful
not-yet-published fallback."
```

---

### Task 4: Legal pages (`/privacy-policy`, `/cookie-policy`, `/terms-and-conditions`)

**Files:**

- Create: `src/app/(site)/(legal)/[slug]/page.tsx`
- Test: `tests/e2e/legal-pages.spec.ts`

**Interfaces:**

- Consumes: `getContentRepository` (Task 3), `PortableText` (Task 1), `Container`, `Section` (existing).
- Produces: no new interfaces — this is a leaf route.

- [ ] **Step 1: Write the failing e2e spec**

Create `tests/e2e/legal-pages.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

const legalRoutes = [
  ['privacy-policy', 'Privacy Policy'],
  ['cookie-policy', 'Cookie Policy'],
  ['terms-and-conditions', 'Terms & Conditions'],
] as const

test.describe('legal pages', () => {
  for (const [slug, title] of legalRoutes) {
    test(`serves /${slug}`, async ({ page }) => {
      await page.goto(`/${slug}`)

      await expect(
        page.getByRole('heading', { level: 1, name: title }),
      ).toBeVisible()
    })
  }

  test('404s for an unlisted slug', async ({ page }) => {
    const response = await page.goto('/not-a-real-legal-page')

    expect(response?.status()).toBe(404)
  })
})
```

- [ ] **Step 2: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/legal-pages.spec.ts`
Expected: FAIL on all three `serves /...` tests — none of the routes exist yet. The 404 test already passes coincidentally (nothing exists), which is expected and fine.

- [ ] **Step 3: Build the shared legal-page route**

Create `src/app/(site)/(legal)/[slug]/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PortableText } from '@/components/content/portable-text'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { getContentRepository } from '@/server/content'

const legalPages = {
  'privacy-policy': 'Privacy Policy',
  'cookie-policy': 'Cookie Policy',
  'terms-and-conditions': 'Terms & Conditions',
} as const

type LegalSlug = keyof typeof legalPages

type LegalPageProps = Readonly<{
  params: Promise<{ slug: string }>
}>

function isLegalSlug(slug: string): slug is LegalSlug {
  return Object.hasOwn(legalPages, slug)
}

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { slug } = await params
  if (!isLegalSlug(slug)) return {}

  return {
    title: legalPages[slug],
    alternates: { canonical: `/${slug}` },
  }
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params
  if (!isLegalSlug(slug)) notFound()

  const page = await getContentRepository().getPageBySlug(slug)

  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold md:text-4xl">{legalPages[slug]}</h1>
        {page?.updatedAt ? (
          <p className="mt-2 text-sm text-slate-600">
            Last updated {formatUpdatedAt(page.updatedAt)}
          </p>
        ) : null}
        {page ? (
          <div className="mt-6">
            <PortableText content={page.body} />
          </div>
        ) : (
          <p className="mt-6 text-lg text-slate-600">
            This page is being finalised. Contact us if you need this
            information sooner.
          </p>
        )}
      </Container>
    </Section>
  )
}

function formatUpdatedAt(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(
    new Date(iso),
  )
}
```

- [ ] **Step 4: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/legal-pages.spec.ts`
Expected: PASS, all 4 tests green.

- [ ] **Step 5: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes the three static legal routes (via `generateStaticParams`) and no route for arbitrary slugs.

- [ ] **Step 6: Commit**

```bash
git add "src/app/(site)/(legal)" tests/e2e/legal-pages.spec.ts
git commit -m "feat: build the three legal pages on one shared route

Single-column prose from the page document type, restricted to an
explicit three-slug allow-list (404 otherwise) so legal routes stay
code-controlled rather than CMS-open."
```

---

### Task 5: `features/faqs` (`faqCategory` + `faq`) + link annotations on `faq.answer`

**Files:**

- Create: `src/features/faqs/domain/faq.ts`
- Create: `src/features/faqs/domain/repository.ts`
- Create: `src/features/faqs/adapters/sanity/map-faqs.ts`
- Test: `src/features/faqs/adapters/sanity/map-faqs.test.ts`
- Create: `src/features/faqs/adapters/sanity/repository.ts`
- Test: `src/features/faqs/adapters/sanity/repository.test.ts`
- Modify: `src/sanity/schemas/faq.ts` (add link annotation support to `answer`)

**Interfaces:**

- Consumes: `portableTextBlocksOnlySchema`, `PortableTextBlock` (Task 1).
- Produces: `Faq` type (`{ question, answer: readonly PortableTextBlock[], anchor?: string }`), `FaqCategory` type (`{ title, faqs: readonly Faq[] }`), `FaqsRepository` type (`{ listFaqCategories(): Promise<readonly FaqCategory[]> }`), `createSanityFaqsRepository(fetch)` — consumed by Task 6.

- [ ] **Step 1: Write the failing mapper tests**

Create `src/features/faqs/adapters/sanity/map-faqs.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import { parseFaqCategories } from './map-faqs'

describe('parseFaqCategories', () => {
  it('maps categories with their nested FAQs', () => {
    const categories = parseFaqCategories([
      {
        title: 'Shipping & Delivery',
        faqs: [
          {
            question: 'Do you ship to Botswana?',
            answer: [
              { _type: 'block', children: [{ _type: 'span', text: 'Yes.' }] },
            ],
            anchor: 'shipping-botswana',
          },
        ],
      },
    ])

    expect(categories).toHaveLength(1)
    expect(categories[0]?.title).toBe('Shipping & Delivery')
    expect(categories[0]?.faqs[0]?.question).toBe('Do you ship to Botswana?')
    expect(categories[0]?.faqs[0]?.anchor).toBe('shipping-botswana')
  })

  it('defaults a category with no FAQs to an empty list', () => {
    const categories = parseFaqCategories([{ title: 'Empty category' }])

    expect(categories[0]?.faqs).toEqual([])
  })

  it('returns an empty array when the query result is not an array', () => {
    expect(parseFaqCategories(null)).toEqual([])
    expect(parseFaqCategories(undefined)).toEqual([])
  })
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run src/features/faqs/adapters/sanity/map-faqs.test.ts`
Expected: FAIL — `Cannot find module './map-faqs'`.

- [ ] **Step 3: Add the domain types**

Create `src/features/faqs/domain/faq.ts`:

```ts
import type { PortableTextBlock } from '@/lib/sanity/portable-text'

export type Faq = Readonly<{
  question: string
  answer: readonly PortableTextBlock[]
  anchor?: string
}>

export type FaqCategory = Readonly<{
  title: string
  faqs: readonly Faq[]
}>
```

Create `src/features/faqs/domain/repository.ts`:

```ts
import type { FaqCategory } from './faq'

export type FaqsRepository = Readonly<{
  listFaqCategories(): Promise<readonly FaqCategory[]>
}>
```

- [ ] **Step 4: Implement the mapper**

Create `src/features/faqs/adapters/sanity/map-faqs.ts`:

```ts
import { z } from 'zod'

import { portableTextBlocksOnlySchema } from '@/lib/sanity/portable-text'

import type { FaqCategory } from '../../domain/faq'

const faqSchema = z.object({
  question: z.string().min(1),
  answer: portableTextBlocksOnlySchema,
  anchor: z.string().optional(),
})

const faqCategoryDocumentSchema = z.object({
  title: z.string().min(1),
  faqs: z
    .array(faqSchema)
    .nullish()
    .transform((value) => value ?? []),
})

const faqCategoriesSchema = z
  .array(faqCategoryDocumentSchema)
  .nullish()
  .transform((value) => value ?? [])

export function parseFaqCategories(data: unknown): readonly FaqCategory[] {
  return faqCategoriesSchema.parse(data)
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run src/features/faqs/adapters/sanity/map-faqs.test.ts`
Expected: PASS, all 3 tests green.

- [ ] **Step 6: Write the failing repository tests**

Create `src/features/faqs/adapters/sanity/repository.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import { createSanityFaqsRepository } from './repository'

describe('createSanityFaqsRepository', () => {
  it('lists FAQ categories parsed into domain models', async () => {
    const repository = createSanityFaqsRepository(async () => [
      {
        title: 'Pricing, VAT & Payment',
        faqs: [
          {
            question: 'Is VAT included?',
            answer: [
              {
                _type: 'block',
                children: [{ _type: 'span', text: 'Depends on destination.' }],
              },
            ],
          },
        ],
      },
    ])

    const categories = await repository.listFaqCategories()

    expect(categories).toHaveLength(1)
    expect(categories[0]?.faqs).toHaveLength(1)
  })

  it('returns an empty array when nothing is published', async () => {
    const repository = createSanityFaqsRepository(async () => null)

    expect(await repository.listFaqCategories()).toEqual([])
  })
})
```

- [ ] **Step 7: Run the tests to verify they fail**

Run: `npx vitest run src/features/faqs/adapters/sanity/repository.test.ts`
Expected: FAIL — `Cannot find module './repository'`.

- [ ] **Step 8: Implement the repository**

Create `src/features/faqs/adapters/sanity/repository.ts`:

```ts
import { defineQuery } from 'next-sanity'

import type { FaqsRepository } from '../../domain/repository'
import { parseFaqCategories } from './map-faqs'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

export const faqCategoriesQuery = defineQuery(
  `*[_type == "faqCategory"] | order(order asc){
    title,
    "faqs": *[
      _type == "faq" &&
      references(^._id) &&
      !(_id in path("drafts.**"))
    ] | order(order asc){
      question,
      answer,
      "anchor": anchor.current
    }
  }`,
)

export function createSanityFaqsRepository(fetch: SanityFetch): FaqsRepository {
  return {
    async listFaqCategories() {
      return parseFaqCategories(await fetch(faqCategoriesQuery))
    },
  }
}
```

- [ ] **Step 9: Run the tests to verify they pass**

Run: `npx vitest run src/features/faqs/adapters/sanity/repository.test.ts`
Expected: PASS, both tests green.

- [ ] **Step 10: Add link support and restrict heading styles on the `faq.answer` schema field**

Same reasoning as Task 2 Step 10 — restrict Studio's style options to exactly what the shared renderer and Zod schema support (`normal`/`h2`/`h3`), so an editor can never pick an unparseable style.

In `src/sanity/schemas/faq.ts`, change the `answer` field from:

```ts
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
```

to:

```ts
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          marks: {
            annotations: [
              {
                type: 'object',
                name: 'link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
      ],
      validation: (rule) => rule.required(),
    }),
```

- [ ] **Step 11: Regenerate Sanity types**

Run: `npm run typegen`
Expected: succeeds, `sanity.types.ts` is updated.

- [ ] **Step 12: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass.

- [ ] **Step 13: Commit**

```bash
git add src/features/faqs src/sanity/schemas/faq.ts sanity.types.ts
git commit -m "feat: add the FAQs feature (categories with nested questions)

Domain model, Zod adapter, and Sanity repository that groups
published FAQs by category and sort order. Also enables link
annotations on faq.answer, e.g. linking a FOB/CIF answer to Contact."
```

---

### Task 6: FAQ accordion component + `/faqs` page

**Files:**

- Create: `src/components/faqs/faq-accordion.tsx`
- Test: `src/components/faqs/faq-accordion.test.tsx`
- Create: `src/server/faqs.ts`
- Create: `src/app/(site)/faqs/page.tsx`
- Test: `tests/e2e/faqs.spec.ts`

**Interfaces:**

- Consumes: `FaqCategory`, `FaqsRepository`, `createSanityFaqsRepository` (Task 5); `PortableText` (Task 1); `classNames` (existing, `src/lib/class-names.ts`).
- Produces: `FaqAccordion` component (prop: `categories: readonly FaqCategory[]`); `getFaqsRepository()`.

- [ ] **Step 1: Write the failing accordion tests**

Create `src/components/faqs/faq-accordion.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { FaqCategory } from '@/features/faqs/domain/faq'

import { FaqAccordion } from './faq-accordion'

const categories: readonly FaqCategory[] = [
  {
    title: 'Shipping & Delivery',
    faqs: [
      {
        question: 'Do you ship to Botswana?',
        answer: [
          {
            _type: 'block',
            children: [{ _type: 'span', text: 'Yes, by RoRo or container.' }],
          },
        ],
        anchor: 'shipping-botswana',
      },
      {
        question: 'How long does shipping take?',
        answer: [
          {
            _type: 'block',
            children: [{ _type: 'span', text: '6 to 10 weeks typically.' }],
          },
        ],
      },
    ],
  },
]

describe('FaqAccordion', () => {
  it('renders each category heading and question', () => {
    render(<FaqAccordion categories={categories} />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Shipping & Delivery' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    ).toBeInTheDocument()
  })

  it('collapses answers by default', () => {
    render(<FaqAccordion categories={categories} />)

    expect(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText('Yes, by RoRo or container.'),
    ).not.toBeInTheDocument()
  })

  it('opens one answer without closing another', () => {
    render(<FaqAccordion categories={categories} />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'How long does shipping take?' }),
    )

    expect(screen.getByText('Yes, by RoRo or container.')).toBeInTheDocument()
    expect(screen.getByText('6 to 10 weeks typically.')).toBeInTheDocument()
  })

  it('sets the anchor id from the FAQ slug', () => {
    render(<FaqAccordion categories={categories} />)

    expect(document.getElementById('shipping-botswana')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run src/components/faqs/faq-accordion.test.tsx`
Expected: FAIL — `Cannot find module './faq-accordion'`.

- [ ] **Step 3: Implement the accordion**

Create `src/components/faqs/faq-accordion.tsx`:

```tsx
'use client'

import { useId, useState } from 'react'

import { PortableText } from '@/components/content/portable-text'
import type { Faq, FaqCategory } from '@/features/faqs/domain/faq'
import { classNames } from '@/lib/class-names'

type FaqAccordionProps = Readonly<{
  categories: readonly FaqCategory[]
}>

export function FaqAccordion({ categories }: FaqAccordionProps) {
  return (
    <div className="space-y-10">
      {categories.map((category) => (
        <div key={category.title}>
          <h2 className="text-2xl font-semibold">{category.title}</h2>
          <div className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200">
            {category.faqs.map((faq) => (
              <FaqItem key={faq.anchor ?? faq.question} faq={faq} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function FaqItem({ faq }: { faq: Faq }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div id={faq.anchor} className="scroll-mt-24 py-4">
      <button
        type="button"
        className="text-navy-900 flex min-h-11 w-full items-center justify-between gap-4 text-left font-semibold"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{faq.question}</span>
        <span
          aria-hidden="true"
          className={classNames(
            'shrink-0 transition-transform duration-200',
            open && 'rotate-180',
          )}
        >
          ▾
        </span>
      </button>
      {open ? (
        <div id={panelId} className="mt-3 text-slate-600">
          <PortableText content={faq.answer} />
        </div>
      ) : null}
    </div>
  )
}
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npx vitest run src/components/faqs/faq-accordion.test.tsx`
Expected: PASS, all 4 tests green.

- [ ] **Step 5: Add the cached reader**

Create `src/server/faqs.ts`:

```ts
import 'server-only'

import { createSanityFaqsRepository } from '@/features/faqs/adapters/sanity/repository'
import type { FaqsRepository } from '@/features/faqs/domain/repository'
import { contentCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: FaqsRepository | undefined

export function getFaqsRepository(): FaqsRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityFaqsRepository((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [contentCacheTag] },
      }),
    )
  }

  return repository
}
```

- [ ] **Step 6: Write the failing e2e spec**

Create `tests/e2e/faqs.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

test.describe('FAQs page', () => {
  test('serves the FAQs page', async ({ page }) => {
    await page.goto('/faqs')

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Frequently Asked Questions',
      }),
    ).toBeVisible()
  })

  test('shows a closing CTA linking to Contact Us', async ({ page }) => {
    await page.goto('/faqs')

    await expect(
      page.getByRole('main').getByRole('link', { name: 'Contact Us' }),
    ).toHaveAttribute('href', '/contact-us')
  })
})
```

- [ ] **Step 7: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/faqs.spec.ts`
Expected: FAIL — `/faqs` doesn't exist yet.

- [ ] **Step 8: Build the FAQs page**

Create `src/app/(site)/faqs/page.tsx`:

```tsx
import type { Metadata, Route } from 'next'
import Link from 'next/link'

import { FaqAccordion } from '@/components/faqs/faq-accordion'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import type { FaqCategory } from '@/features/faqs/domain/faq'
import { getFaqsRepository } from '@/server/faqs'

export const metadata: Metadata = {
  title: 'FAQs',
  description:
    'Answers to common questions about buying, selling, and shipping vehicles with Calculative Automotive.',
  alternates: { canonical: '/faqs' },
}

export default async function FaqsPage() {
  const categories = await getFaqsRepository().listFaqCategories()
  const hasFaqs = categories.some((category) => category.faqs.length > 0)

  return (
    <>
      <Section className="pb-8">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            Answers to common questions about buying, selling, and shipping.
          </p>
        </Container>
      </Section>
      <Section tone="muted">
        <Container>
          {hasFaqs ? (
            <>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(faqStructuredData(categories)).replace(
                    /</g,
                    '\\u003c',
                  ),
                }}
              />
              <FaqAccordion categories={categories} />
            </>
          ) : (
            <p className="text-lg text-slate-600">
              We&rsquo;re still putting our FAQs together. In the meantime,{' '}
              <Link
                className="text-navy-600 underline"
                href={'/contact-us' as Route}
              >
                contact us
              </Link>{' '}
              with any questions.
            </p>
          )}
        </Container>
      </Section>
      <Section>
        <Container className="rounded-card border border-slate-200 bg-white p-6 text-center md:p-8">
          <h2 className="text-2xl font-semibold">
            Can&rsquo;t find your answer?
          </h2>
          <p className="mt-2 text-slate-600">
            Call, WhatsApp, or send us a message.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact-us">Contact Us</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}

function faqStructuredData(categories: readonly FaqCategory[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categories.flatMap((category) =>
      category.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
            .flatMap(
              (block) => block.children?.map((child) => child.text ?? '') ?? [],
            )
            .join(' '),
        },
      })),
    ),
  }
}
```

- [ ] **Step 9: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/faqs.spec.ts`
Expected: PASS, both tests green.

- [ ] **Step 10: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes `/faqs`.

- [ ] **Step 11: Commit**

```bash
git add src/components/faqs src/server/faqs.ts "src/app/(site)/faqs" tests/e2e/faqs.spec.ts
git commit -m "feat: build the FAQs page with a grouped accordion

Disclosure-pattern accordion (independently openable, anchor ids,
FAQPage structured data when content exists), empty-state fallback
otherwise, closing CTA to Contact Us."
```

---

### Task 7: Extend `features/settings` with the `sell*` fields (schema already exists — domain/adapter only) + a small copy fix

**Files:**

- Modify: `src/features/settings/domain/site-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.test.ts`
- Modify: `src/features/settings/adapters/sanity/repository.ts`
- Modify: `src/sanity/schemas/site-settings.ts` (link annotations on `sellProposition`; rename the stale "Sell your truck" group/copy to match the current cars+trucks brand)

**Interfaces:**

- Consumes: `PortableTextBlock`, `portableTextBlocksOnlySchema` (Task 1).
- Produces: `SiteSettings.sellHeading?`, `SiteSettings.sellProposition: readonly PortableTextBlock[]`, `SiteSettings.sellAcceptedTypes: readonly string[]`, `SiteSettings.sellConfirmationMessage?` — consumed by Task 9 (Sell Your Vehicle page).

- [ ] **Step 1: Write the failing mapper tests**

In `src/features/settings/adapters/sanity/map-settings.test.ts`, add two `it` blocks inside `describe('parseSiteSettingsDocument', ...)`:

```ts
it('maps sell fields when present', () => {
  const settings = parseSiteSettingsDocument({
    sellHeading: 'We Buy Vehicles',
    sellProposition: [
      {
        _type: 'block',
        children: [
          { _type: 'span', text: 'Cars, trucks, trailers and plant.' },
        ],
      },
    ],
    sellAcceptedTypes: ['Cars', 'Trucks', 'Trailers', 'Plant'],
    sellConfirmationMessage: 'Thanks — we will call you back within 24 hours.',
  })

  expect(settings?.sellHeading).toBe('We Buy Vehicles')
  expect(settings?.sellProposition).toHaveLength(1)
  expect(settings?.sellAcceptedTypes).toEqual([
    'Cars',
    'Trucks',
    'Trailers',
    'Plant',
  ])
  expect(settings?.sellConfirmationMessage).toBe(
    'Thanks — we will call you back within 24 hours.',
  )
})

it('defaults sell fields to empty when absent', () => {
  const settings = parseSiteSettingsDocument({
    businessName: 'Calculative Automotive',
  })

  expect(settings?.sellHeading).toBeUndefined()
  expect(settings?.sellProposition).toEqual([])
  expect(settings?.sellAcceptedTypes).toEqual([])
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: FAIL — `settings?.sellHeading` is `undefined` on the first assertion (field does not exist on the parsed type yet).

- [ ] **Step 3: Extend the domain type**

In `src/features/settings/domain/site-settings.ts`, add the import and four new fields. Change:

```ts
export type SocialLinks = Readonly<{
  facebook?: string
  linkedin?: string
}>
```

to:

```ts
import type { PortableTextBlock } from '@/lib/sanity/portable-text'

export type SocialLinks = Readonly<{
  facebook?: string
  linkedin?: string
}>
```

And add these fields to `SiteSettings`, immediately after `footerText?: string`:

```ts
  footerText?: string
  sellHeading?: string
  sellProposition: readonly PortableTextBlock[]
  sellAcceptedTypes: readonly string[]
  sellConfirmationMessage?: string
}>
```

- [ ] **Step 4: Extend the Zod mapping schema**

In `src/features/settings/adapters/sanity/map-settings.ts`, add the import:

```ts
import { portableTextBlocksOnlySchema } from '@/lib/sanity/portable-text'
```

Add to `settingsDocumentSchema`, after `footerText: optionalString,`:

```ts
  footerText: optionalString,
  sellHeading: optionalString,
  sellProposition: portableTextBlocksOnlySchema,
  sellAcceptedTypes: z
    .array(z.string())
    .nullish()
    .transform((value) => value ?? []),
  sellConfirmationMessage: optionalString,
```

Add to the `parseSiteSettingsDocument` return object, after `footerText: document.footerText,`:

```ts
    footerText: document.footerText,
    sellHeading: document.sellHeading,
    sellProposition: document.sellProposition,
    sellAcceptedTypes: document.sellAcceptedTypes,
    sellConfirmationMessage: document.sellConfirmationMessage,
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: PASS, all tests in the file green.

- [ ] **Step 6: Extend the GROQ projection**

In `src/features/settings/adapters/sanity/repository.ts`, add to `siteSettingsQuery`, after `footerText`:

```ts
export const siteSettingsQuery = defineQuery(
  `*[_type == "siteSettings"][0]{
    businessName,
    phone,
    whatsappNumber,
    email,
    addressLines,
    openingHours,
    appointmentNotice,
    socialLinks,
    shippingDestinations,
    organisationLegalName,
    vatNumber,
    companyRegNumber,
    footerText,
    sellHeading,
    sellProposition,
    sellAcceptedTypes,
    sellConfirmationMessage
  }`,
)
```

- [ ] **Step 7: Update the Studio schema — rename the stale "Sell your truck" group, fix the example copy, add link annotations**

In `src/sanity/schemas/site-settings.ts`, change the group title:

```ts
    { name: 'sell', title: 'Sell your truck' },
```

to:

```ts
    { name: 'sell', title: 'Sell your vehicle' },
```

Change the `sellAcceptedTypes` description:

```ts
      description: 'e.g. Trucks, Trailers, Pickups, Plant.',
```

to:

```ts
      description: 'e.g. Cars, Trucks, Trailers, Pickups, Plant.',
```

Change the `sellProposition` field's `of` array from:

```ts
      of: [{ type: 'block' }],
```

to (restricting styles to what the shared renderer/Zod schema support, same reasoning as Task 2 Step 10):

```ts
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          marks: {
            annotations: [
              {
                type: 'object',
                name: 'link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
      ],
```

- [ ] **Step 8: Regenerate Sanity types**

Run: `npm run typegen`
Expected: succeeds, `sanity.types.ts` is updated.

- [ ] **Step 9: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass.

- [ ] **Step 10: Commit**

```bash
git add src/features/settings src/sanity/schemas/site-settings.ts sanity.types.ts
git commit -m "feat: wire sell fields into the settings domain layer

The Sanity schema for sellHeading/sellProposition/sellAcceptedTypes/
sellConfirmationMessage already existed (ADR 0005); this adds the
domain type, Zod mapper, and GROQ projection so pages can read them.
Also renames the stale 'Sell your truck' Studio tab and enables link
annotations on the proposition field."
```

---

### Task 8: Add the `requestVehicle` field group (new schema + domain/adapter)

**Files:**

- Modify: `src/sanity/schemas/site-settings.ts`
- Modify: `src/features/settings/domain/site-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.test.ts`
- Modify: `src/features/settings/adapters/sanity/repository.ts`

**Interfaces:**

- Consumes: `PortableTextBlock`, `portableTextBlocksOnlySchema` (Task 1).
- Produces: `SiteSettings.requestHeading?`, `SiteSettings.requestIntro: readonly PortableTextBlock[]`, `SiteSettings.requestConfirmationMessage?` — consumed by Task 11 (Request a Vehicle page).

- [ ] **Step 1: Add the Studio schema fields**

In `src/sanity/schemas/site-settings.ts`, add a new group to the `groups` array, immediately after `{ name: 'sell', title: 'Sell your vehicle' }`:

```ts
    { name: 'sell', title: 'Sell your vehicle' },
    { name: 'requestVehicle', title: 'Request a vehicle' },
```

Add three new fields immediately after the `sellConfirmationMessage` field block (before `defaultSeoTitle`):

```ts
    defineField({
      name: 'requestHeading',
      title: 'Request page headline',
      type: 'string',
      group: 'requestVehicle',
    }),
    defineField({
      name: 'requestIntro',
      title: 'Request intro',
      type: 'array',
      group: 'requestVehicle',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          marks: {
            annotations: [
              {
                type: 'object',
                name: 'link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
      ],
      description:
        'Shown above the form, e.g. "Tell us the make, model, year, and your budget."',
    }),
    defineField({
      name: 'requestConfirmationMessage',
      title: 'Requester confirmation message',
      type: 'text',
      rows: 4,
      group: 'requestVehicle',
      description: 'Shown and emailed to the customer after submission.',
    }),
```

- [ ] **Step 2: Regenerate Sanity types**

Run: `npm run typegen`
Expected: succeeds, `sanity.types.ts` is updated.

- [ ] **Step 3: Write the failing mapper tests**

In `src/features/settings/adapters/sanity/map-settings.test.ts`, add two `it` blocks:

```ts
it('maps request-a-vehicle fields when present', () => {
  const settings = parseSiteSettingsDocument({
    requestHeading: 'Request a Vehicle',
    requestIntro: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Tell us the make, model, year, and your budget.',
          },
        ],
      },
    ],
    requestConfirmationMessage: 'Thanks — we will be in touch shortly.',
  })

  expect(settings?.requestHeading).toBe('Request a Vehicle')
  expect(settings?.requestIntro).toHaveLength(1)
  expect(settings?.requestConfirmationMessage).toBe(
    'Thanks — we will be in touch shortly.',
  )
})

it('defaults request-a-vehicle fields to empty when absent', () => {
  const settings = parseSiteSettingsDocument({
    businessName: 'Calculative Automotive',
  })

  expect(settings?.requestHeading).toBeUndefined()
  expect(settings?.requestIntro).toEqual([])
})
```

- [ ] **Step 4: Run the tests to verify they fail**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: FAIL — `settings?.requestHeading` is `undefined`.

- [ ] **Step 5: Extend the domain type**

In `src/features/settings/domain/site-settings.ts`, add three fields to `SiteSettings`, immediately after `sellConfirmationMessage?: string`:

```ts
  sellConfirmationMessage?: string
  requestHeading?: string
  requestIntro: readonly PortableTextBlock[]
  requestConfirmationMessage?: string
}>
```

- [ ] **Step 6: Extend the Zod mapping schema**

In `src/features/settings/adapters/sanity/map-settings.ts`, add to `settingsDocumentSchema`, after `sellConfirmationMessage: optionalString,`:

```ts
  sellConfirmationMessage: optionalString,
  requestHeading: optionalString,
  requestIntro: portableTextBlocksOnlySchema,
  requestConfirmationMessage: optionalString,
```

Add to the `parseSiteSettingsDocument` return object, after `sellConfirmationMessage: document.sellConfirmationMessage,`:

```ts
    sellConfirmationMessage: document.sellConfirmationMessage,
    requestHeading: document.requestHeading,
    requestIntro: document.requestIntro,
    requestConfirmationMessage: document.requestConfirmationMessage,
```

- [ ] **Step 7: Run the tests to verify they pass**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: PASS, all tests in the file green.

- [ ] **Step 8: Extend the GROQ projection**

In `src/features/settings/adapters/sanity/repository.ts`, add to `siteSettingsQuery`, after `sellConfirmationMessage`:

```ts
    sellConfirmationMessage,
    requestHeading,
    requestIntro,
    requestConfirmationMessage
  }`,
)
```

- [ ] **Step 9: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass.

- [ ] **Step 10: Commit**

```bash
git add src/sanity/schemas/site-settings.ts src/features/settings sanity.types.ts
git commit -m "feat: add the requestVehicle field group to site settings

New siteSettings group (requestHeading/requestIntro/
requestConfirmationMessage) mirroring the sell* pattern, for the
Request a Vehicle page's editorial copy."
```

---

### Task 9: Sell Your Vehicle page (`/sell-your-vehicle`)

**Files:**

- Create: `src/app/(site)/sell-your-vehicle/page.tsx`
- Test: `tests/e2e/sell-your-vehicle.spec.ts`

**Interfaces:**

- Consumes: `getSiteSettings` (existing); `PortableText` (Task 1); `TextField`/`SelectField`/`TextareaField`/`CheckboxField` (existing, `src/components/forms/field.tsx`); `Button`, `ButtonLink` (existing).

- [ ] **Step 1: Write the failing e2e spec**

Create `tests/e2e/sell-your-vehicle.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

test.describe('Sell Your Vehicle page', () => {
  test('serves the page with a stubbed sell form', async ({ page }) => {
    await page.goto('/sell-your-vehicle')

    // The heading falls back to a literal nav-label string only when
    // `sellHeading` is unset in Sanity; assert structurally (an h1 exists)
    // rather than on exact text, since live CMS content can supply any string.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByLabel('Make')).toBeVisible()
    await expect(page.getByLabel('Model')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Get a Price For Your Vehicle' }),
    ).toBeDisabled()
  })
})
```

- [ ] **Step 2: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/sell-your-vehicle.spec.ts`
Expected: FAIL — `/sell-your-vehicle` doesn't exist yet.

- [ ] **Step 3: Build the page**

Create `src/app/(site)/sell-your-vehicle/page.tsx`:

```tsx
import type { Metadata } from 'next'

import { PortableText } from '@/components/content/portable-text'
import {
  CheckboxField,
  SelectField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button, ButtonLink } from '@/components/ui/button'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Sell Your Vehicle',
  description:
    'Sell your car, truck, trailer or plant to Calculative Automotive.',
  alternates: { canonical: '/sell-your-vehicle' },
}

export default async function SellYourVehiclePage() {
  const settings = await getSiteSettings()

  return (
    <>
      <Section className="pb-8">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            {settings?.sellHeading ?? 'Sell Your Vehicle'}
          </h1>
          {settings && settings.sellProposition.length > 0 ? (
            <div className="mt-4 text-lg text-slate-600">
              <PortableText content={settings.sellProposition} />
            </div>
          ) : null}
          {settings && settings.sellAcceptedTypes.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {settings.sellAcceptedTypes.map((type) => (
                <li
                  key={type}
                  className="rounded-button bg-grey-50 text-navy-900 border border-slate-200 px-3 py-1 text-sm font-semibold"
                >
                  {type}
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </Section>
      <Section tone="muted">
        <Container className="max-w-2xl">
          <form className="space-y-5" aria-describedby="sell-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="sell-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="sell-company"
                name="company"
                label="Company (optional)"
              />
            </div>
            <TextField
              id="sell-email"
              name="email"
              type="email"
              label="Email"
              required
            />
            <TextField
              id="sell-phone"
              name="phone"
              type="tel"
              label="Telephone"
              required
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <TextField id="sell-make" name="make" label="Make" required />
              <TextField id="sell-model" name="model" label="Model" required />
              <TextField id="sell-year" name="year" label="Year" required />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="sell-mileage"
                name="mileage"
                label="Mileage (km)"
              />
              <SelectField id="sell-gearbox" name="gearbox" label="Gearbox">
                <option value="manual">Manual</option>
                <option value="automatic">Automatic</option>
              </SelectField>
            </div>
            <TextareaField
              id="sell-notes"
              name="notes"
              label="Anything else we should know?"
              hint="Condition, service history, photos you can share separately."
            />
            <CheckboxField
              id="sell-consent"
              name="consent"
              label="I agree to be contacted about this vehicle."
              required
            />
            <div>
              <Button type="submit" disabled>
                Get a Price For Your Vehicle
              </Button>
              <p id="sell-form-status" className="mt-2 text-sm text-slate-600">
                Online submission is coming soon. For now, call or WhatsApp us —
                details below.
              </p>
            </div>
          </form>
        </Container>
      </Section>
      <Section>
        <Container className="rounded-card flex flex-wrap items-center justify-between gap-4 border border-slate-200 p-6 md:p-8">
          <div>
            <h2 className="text-2xl font-semibold">Prefer to talk?</h2>
            <p className="mt-1 text-slate-600">Call or WhatsApp us directly.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {settings?.phone ? (
              <ButtonLink
                href={`tel:${settings.phone}`}
                external
                variant="secondary"
              >
                Call {settings.phone}
              </ButtonLink>
            ) : null}
            {settings?.whatsappHref ? (
              <ButtonLink
                href={settings.whatsappHref}
                external
                variant="whatsapp"
              >
                WhatsApp us
              </ButtonLink>
            ) : null}
          </div>
        </Container>
      </Section>
    </>
  )
}
```

- [ ] **Step 4: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/sell-your-vehicle.spec.ts`
Expected: PASS.

- [ ] **Step 5: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes `/sell-your-vehicle`.

- [ ] **Step 6: Commit**

```bash
git add "src/app/(site)/sell-your-vehicle" tests/e2e/sell-your-vehicle.spec.ts
git commit -m "feat: build the Sell Your Vehicle page

Heading/proposition/accepted-types from site settings, a fully-built
but submit-disabled sell form, and a call/WhatsApp alternative-
contact block. Online submission is a later slice."
```

---

### Task 10: Contact Us page (`/contact-us`)

**Files:**

- Create: `src/app/(site)/contact-us/page.tsx`
- Test: `tests/e2e/contact-us.spec.ts`

**Interfaces:**

- Consumes: `getSiteSettings` (existing); `TextField`/`SelectField`/`TextareaField`/`CheckboxField` (existing); `Card` (existing, `src/components/ui/card.tsx`).

- [ ] **Step 1: Write the failing e2e spec**

Create `tests/e2e/contact-us.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

test.describe('Contact Us page', () => {
  test('serves the page with a stubbed enquiry form', async ({ page }) => {
    await page.goto('/contact-us')

    await expect(
      page.getByRole('heading', { level: 1, name: 'Contact Us' }),
    ).toBeVisible()
    await expect(page.getByLabel('Full name')).toBeVisible()
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Subject')).toBeVisible()
    await expect(page.getByLabel('Message')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Send Message' }),
    ).toBeDisabled()
  })
})
```

- [ ] **Step 2: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/contact-us.spec.ts`
Expected: FAIL — `/contact-us` doesn't exist yet.

- [ ] **Step 3: Build the page**

Create `src/app/(site)/contact-us/page.tsx`:

```tsx
import type { Metadata } from 'next'

import {
  CheckboxField,
  SelectField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Calculative Automotive.',
  alternates: { canonical: '/contact-us' },
}

export default async function ContactUsPage() {
  const settings = await getSiteSettings()

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr]">
          <Card className="h-fit space-y-4 p-6">
            {settings?.appointmentNotice ? (
              <p className="text-navy-900 font-semibold">
                {settings.appointmentNotice}
              </p>
            ) : null}
            <dl className="space-y-3 text-slate-600">
              {settings?.phone ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Phone</dt>
                  <dd>
                    <a className="underline" href={`tel:${settings.phone}`}>
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.whatsappHref ? (
                <div>
                  <dt className="text-navy-900 font-semibold">WhatsApp</dt>
                  <dd>
                    <a className="underline" href={settings.whatsappHref}>
                      {settings.whatsappNumber}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.email ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Email</dt>
                  <dd>
                    <a className="underline" href={`mailto:${settings.email}`}>
                      {settings.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.addressLines && settings.addressLines.length > 0 ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Address</dt>
                  <dd>
                    {settings.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
              ) : null}
              {settings?.openingHours ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Opening hours</dt>
                  <dd>{settings.openingHours}</dd>
                </div>
              ) : null}
              {settings?.vatNumber ? (
                <div>
                  <dt className="text-navy-900 font-semibold">VAT No</dt>
                  <dd>{settings.vatNumber}</dd>
                </div>
              ) : null}
              {settings?.companyRegNumber ? (
                <div>
                  <dt className="text-navy-900 font-semibold">
                    Company Reg No
                  </dt>
                  <dd>{settings.companyRegNumber}</dd>
                </div>
              ) : null}
            </dl>
          </Card>
          <form className="space-y-5" aria-describedby="contact-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="contact-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="contact-email"
                name="email"
                type="email"
                label="Email"
                required
              />
            </div>
            <TextField
              id="contact-phone"
              name="phone"
              type="tel"
              label="Phone (optional)"
            />
            <SelectField
              id="contact-subject"
              name="subject"
              label="Subject"
              required
            >
              <option value="general">General</option>
              <option value="buying">Buying a vehicle</option>
              <option value="selling">Selling a vehicle</option>
              <option value="shipping">Shipping & export</option>
              <option value="other">Other</option>
            </SelectField>
            <TextareaField
              id="contact-message"
              name="message"
              label="Message"
              required
            />
            <CheckboxField
              id="contact-consent"
              name="consent"
              label="I agree to be contacted about my enquiry."
              required
            />
            <div>
              <Button type="submit" disabled>
                Send Message
              </Button>
              <p
                id="contact-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. Please call, WhatsApp, or
                email us directly in the meantime.
              </p>
            </div>
          </form>
        </div>
      </Container>
    </Section>
  )
}
```

- [ ] **Step 4: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/contact-us.spec.ts`
Expected: PASS.

- [ ] **Step 5: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes `/contact-us`.

- [ ] **Step 6: Commit**

```bash
git add "src/app/(site)/contact-us" tests/e2e/contact-us.spec.ts
git commit -m "feat: build the Contact Us page

Contact-details card from site settings beside a fully-built,
submit-disabled general enquiry form. Online submission is a later
slice."
```

---

### Task 11: Request a Vehicle page (`/request-a-vehicle`) + navigation entry

**Files:**

- Create: `src/app/(site)/request-a-vehicle/page.tsx`
- Modify: `src/components/layout/navigation.ts`
- Test: `tests/e2e/request-a-vehicle.spec.ts`

**Interfaces:**

- Consumes: `getSiteSettings` (existing, extended in Task 8); `PortableText` (Task 1); form field components (existing).

- [ ] **Step 1: Write the failing e2e spec**

Create `tests/e2e/request-a-vehicle.spec.ts`:

```ts
import { expect, test } from '@playwright/test'

test.describe('Request a Vehicle page', () => {
  test('serves the page with a stubbed request form', async ({ page }) => {
    await page.goto('/request-a-vehicle')

    // The heading falls back to a literal nav-label string only when
    // `requestHeading` is unset in Sanity; assert structurally (an h1
    // exists) rather than on exact text, since live CMS content can supply
    // any string (see the analogous fix applied to Task 9's e2e spec).
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByLabel('Make')).toBeVisible()
    await expect(page.getByLabel('Budget (GBP)')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Send Request' }),
    ).toBeDisabled()
  })

  test('is reachable from the primary navigation', async ({ page }) => {
    // The header's <nav aria-label="Main"> is `hidden lg:block` — force a
    // desktop viewport so this test is deterministic under the
    // mobile-chrome project too (mobile reachability is covered by the
    // mobile-menu test below).
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Request a Vehicle' })
      .click()

    await expect(page).toHaveURL('/request-a-vehicle')
  })

  test('is reachable from the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Main menu' })

    await menu.getByRole('link', { name: 'Request a Vehicle' }).click()

    await expect(page).toHaveURL('/request-a-vehicle')
    await expect(menu).not.toBeVisible()
  })
})
```

- [ ] **Step 2: Run the e2e spec to verify it fails**

Run: `npx playwright test tests/e2e/request-a-vehicle.spec.ts`
Expected: FAIL — the route doesn't exist and the nav link isn't there yet.

- [ ] **Step 3: Build the page**

Create `src/app/(site)/request-a-vehicle/page.tsx`:

```tsx
import type { Metadata } from 'next'

import { PortableText } from '@/components/content/portable-text'
import {
  CheckboxField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Request a Vehicle',
  description:
    "Can't find what you're looking for? Tell us the make, model, year, and your budget.",
  alternates: { canonical: '/request-a-vehicle' },
}

export default async function RequestAVehiclePage() {
  const settings = await getSiteSettings()

  return (
    <>
      <Section className="pb-8">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            {settings?.requestHeading ?? 'Request a Vehicle'}
          </h1>
          {settings && settings.requestIntro.length > 0 ? (
            <div className="mt-4 text-lg text-slate-600">
              <PortableText content={settings.requestIntro} />
            </div>
          ) : (
            <p className="mt-4 text-lg text-slate-600">
              Tell us the make, model, year, and your budget, and our team will
              source the right vehicle for you.
            </p>
          )}
        </Container>
      </Section>
      <Section tone="muted">
        <Container className="max-w-2xl">
          <form className="space-y-5" aria-describedby="request-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="request-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="request-email"
                name="email"
                type="email"
                label="Email"
                required
              />
            </div>
            <TextField
              id="request-phone"
              name="phone"
              type="tel"
              label="Phone (optional)"
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <TextField id="request-make" name="make" label="Make" required />
              <TextField
                id="request-model"
                name="model"
                label="Model"
                required
              />
              <TextField id="request-year" name="year" label="Year (approx.)" />
            </div>
            <TextField id="request-budget" name="budget" label="Budget (GBP)" />
            <TextareaField
              id="request-notes"
              name="notes"
              label="Anything else we should know?"
              hint="Body type, mileage, must-have features."
            />
            <CheckboxField
              id="request-consent"
              name="consent"
              label="I agree to be contacted about this request."
              required
            />
            <div>
              <Button type="submit" disabled>
                Send Request
              </Button>
              <p
                id="request-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. Please contact us directly in
                the meantime.
              </p>
            </div>
          </form>
        </Container>
      </Section>
    </>
  )
}
```

- [ ] **Step 4: Add it to the primary navigation**

In `src/components/layout/navigation.ts`, change:

```ts
export const primaryNavigation = [
  { href: '/sell-your-vehicle', label: 'Sell Your Vehicle' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
] as const
```

to:

```ts
export const primaryNavigation = [
  { href: '/sell-your-vehicle', label: 'Sell Your Vehicle' },
  { href: '/request-a-vehicle', label: 'Request a Vehicle' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
] as const
```

This single array feeds both the desktop header nav (`SiteHeader`) and the mobile menu (`MobileNavigation`), so no other component changes are needed.

- [ ] **Step 5: Run the e2e spec to verify it passes**

Run: `npx playwright test tests/e2e/request-a-vehicle.spec.ts`
Expected: PASS, all three tests green.

- [ ] **Step 6: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass; build output includes `/request-a-vehicle`.

- [ ] **Step 7: Commit**

```bash
git add "src/app/(site)/request-a-vehicle" src/components/layout/navigation.ts tests/e2e/request-a-vehicle.spec.ts
git commit -m "feat: build the Request a Vehicle page and add it to the nav

Completes the IA gap flagged in the rebrand design spec — a
buyer-facing sourcing-request form, distinct from Sell Your Vehicle.
Heading/intro from site settings, submit-disabled form, added to
primaryNavigation (desktop header + mobile menu)."
```

---

### Task 12: Full verification sweep

**Files:** None — verification only.

- [ ] **Step 1: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all unit/component tests pass with zero warnings.

- [ ] **Step 2: Run the full e2e suite**

Run: `npx playwright test`
Expected: all specs pass, including the pre-existing `home.spec.ts` and `catalogue.spec.ts` (confirms no regression) alongside the 6 new specs from this plan.

- [ ] **Step 3: Run the production build**

Run: `npm run build`
Expected: succeeds; route list in the build output includes `/about-us`, `/faqs`, `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions`, `/sell-your-vehicle`, `/contact-us`, `/request-a-vehicle`.

- [ ] **Step 4: Manual smoke check**

Run: `npm run dev`, then in a browser visit:

- `/about-us` — renders the "content not yet published" fallback (Studio has no `about-us` page document yet) with working View Vehicles / Contact Us CTAs.
- `/faqs` — renders the "still putting our FAQs together" fallback (no FAQs published yet).
- `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions` — same fallback pattern; `/not-a-real-legal-page` 404s.
- `/sell-your-vehicle` — heading falls back to "Sell Your Vehicle" (no `sellHeading` set), form renders fully, submit button disabled.
- `/contact-us` — contact-details card shows whatever `siteSettings` fields are currently populated (phone/email/VAT/reg at minimum, per the current dataset), form renders fully, submit disabled.
- `/request-a-vehicle` — heading falls back to "Request a Vehicle", intro falls back to the verbatim client copy, form renders fully, submit disabled. Confirm it appears in both the desktop header nav and the mobile menu, between "Sell Your Vehicle" and "FAQs".
- `/studio` — sign in, confirm: the `siteSettings` singleton now shows a "Request a vehicle" tab alongside the renamed "Sell your vehicle" tab; creating a `Page` document with slug `about-us` and some body content, then revisiting `/about-us`, replaces the fallback with the real content (confirms the webhook/cache-tag wiring from Stage 2 still revalidates correctly for the `page` type).

Stop the dev server afterward (`pkill -f "next dev"` or Ctrl-C).

- [ ] **Step 5: Final commit (if the manual smoke check found and fixed anything)**

If Step 4 found and fixed any issue:

```bash
git add -A
git commit -m "fix: address issue found in content-pages smoke check"
```

If no fixes were needed, this task requires no commit — Tasks 1–11 already committed everything.
