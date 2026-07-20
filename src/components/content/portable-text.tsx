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
