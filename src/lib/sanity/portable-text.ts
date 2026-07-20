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
