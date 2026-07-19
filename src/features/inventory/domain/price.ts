export type PriceQualifier = 'exportVatFree' | 'plusVat' | 'none'

export type VehiclePrice = Readonly<{
  priceOnApplication: boolean
  amountGbp?: number
  qualifier: PriceQualifier
}>

const gbpFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})

const qualifierSuffixes: Record<PriceQualifier, string> = {
  exportVatFree: ' export VAT-free',
  plusVat: ' + VAT',
  none: '',
}

export function formatVehiclePrice(price: VehiclePrice): string {
  if (price.priceOnApplication || price.amountGbp === undefined) {
    return 'POA'
  }

  return `${gbpFormatter.format(price.amountGbp)}${qualifierSuffixes[price.qualifier]}`
}
