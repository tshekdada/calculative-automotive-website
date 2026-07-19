import { describe, expect, it } from 'vitest'

import { formatVehiclePrice } from './price'

describe('formatVehiclePrice', () => {
  it('shows POA when the vehicle is price-on-application', () => {
    expect(
      formatVehiclePrice({ priceOnApplication: true, qualifier: 'none' }),
    ).toBe('POA')
  })

  it('shows POA even when a numeric price is present', () => {
    expect(
      formatVehiclePrice({
        priceOnApplication: true,
        amountGbp: 24500,
        qualifier: 'none',
      }),
    ).toBe('POA')
  })

  it('formats a plain GBP price with thousands separators', () => {
    expect(
      formatVehiclePrice({
        priceOnApplication: false,
        amountGbp: 24500,
        qualifier: 'none',
      }),
    ).toBe('£24,500')
  })

  it('appends the export VAT-free qualifier', () => {
    expect(
      formatVehiclePrice({
        priceOnApplication: false,
        amountGbp: 24500,
        qualifier: 'exportVatFree',
      }),
    ).toBe('£24,500 export VAT-free')
  })

  it('appends the plus-VAT qualifier', () => {
    expect(
      formatVehiclePrice({
        priceOnApplication: false,
        amountGbp: 9995,
        qualifier: 'plusVat',
      }),
    ).toBe('£9,995 + VAT')
  })

  it('falls back to POA when not price-on-application but no amount exists', () => {
    expect(
      formatVehiclePrice({ priceOnApplication: false, qualifier: 'none' }),
    ).toBe('POA')
  })
})
