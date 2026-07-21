import { describe, expect, it } from 'vitest'

import { parseSiteSettingsDocument } from './map-settings'

describe('parseSiteSettingsDocument', () => {
  it('maps a full settings document', () => {
    const settings = parseSiteSettingsDocument({
      businessName: 'Calculative Automotive',
      phone: '+44 (0) 1530 589 033',
      whatsappNumber: '+44 7827 342 388',
      email: 'info@example.com',
      addressLines: ['Ashby De La Zouch', 'Leicestershire, England'],
      openingHours: 'Mon–Sat 9.00–17.00, Sunday closed',
      appointmentNotice: 'Viewing strictly by appointment only',
      socialLinks: { facebook: 'https://facebook.com/x', linkedin: null },
      organisationLegalName: 'Calculative Automotive Ltd',
      vatNumber: '980 6442 04',
      companyRegNumber: '7053726',
      footerText: 'Global suppliers of used commercial vehicles.',
    })

    expect(settings?.businessName).toBe('Calculative Automotive')
    expect(settings?.addressLines).toEqual([
      'Ashby De La Zouch',
      'Leicestershire, England',
    ])
    expect(settings?.socialLinks.facebook).toBe('https://facebook.com/x')
    expect(settings?.socialLinks.linkedin).toBeUndefined()
  })

  it('tolerates a sparse document', () => {
    const settings = parseSiteSettingsDocument({
      businessName: 'Calculative Automotive',
    })

    expect(settings?.phone).toBeUndefined()
    expect(settings?.addressLines).toEqual([])
    expect(settings?.socialLinks).toEqual({})
  })

  it('returns null when the document is missing', () => {
    expect(parseSiteSettingsDocument(null)).toBeNull()
    expect(parseSiteSettingsDocument(undefined)).toBeNull()
  })

  it('produces no wa.me link when the WhatsApp number has no digits', () => {
    const settings = parseSiteSettingsDocument({ whatsappNumber: 'TBC' })

    expect(settings?.whatsappHref).toBeUndefined()
  })

  it('builds a wa.me link from the WhatsApp number', () => {
    const settings = parseSiteSettingsDocument({
      whatsappNumber: '+44 (0) 7827 342 388',
    })

    expect(settings?.whatsappHref).toBe('https://wa.me/447827342388')
  })

  it('maps shipping destinations when present', () => {
    const settings = parseSiteSettingsDocument({
      shippingDestinations: [
        { country: 'Botswana', flag: '🇧🇼' },
        { country: 'South Africa', flag: '🇿🇦' },
      ],
    })

    expect(settings?.shippingDestinations).toEqual([
      { country: 'Botswana', flag: '🇧🇼' },
      { country: 'South Africa', flag: '🇿🇦' },
    ])
  })

  it('defaults shipping destinations to an empty array when absent', () => {
    const settings = parseSiteSettingsDocument({
      businessName: 'Calculative Automotive',
    })

    expect(settings?.shippingDestinations).toEqual([])
  })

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
      sellConfirmationMessage:
        'Thanks — we will call you back within 24 hours.',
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
})
