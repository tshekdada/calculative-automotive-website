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
