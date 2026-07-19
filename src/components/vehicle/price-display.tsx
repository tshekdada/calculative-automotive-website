import { Badge } from '@/components/ui/badge'
import type { VehiclePrice } from '@/features/inventory/domain/price'

const gbpFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})

const qualifiers = {
  exportVatFree: 'Export VAT-free',
  plusVat: '+ VAT in UK',
  none: undefined,
} as const

type PriceDisplayProps = Readonly<{
  price: VehiclePrice
  size?: 'card' | 'large'
}>

export function PriceDisplay({ price, size = 'card' }: PriceDisplayProps) {
  if (price.priceOnApplication || price.amountGbp === undefined) {
    return (
      <div>
        <Badge>POA</Badge>
        <p className="mt-1 text-sm text-slate-600">Contact us for the price</p>
      </div>
    )
  }

  return (
    <div>
      <p
        className={
          size === 'large'
            ? 'tnum text-navy-900 text-3xl leading-none font-semibold'
            : 'tnum text-navy-900 text-xl leading-none font-semibold'
        }
      >
        {gbpFormatter.format(price.amountGbp)}
      </p>
      {qualifiers[price.qualifier] ? (
        <p className="mt-1 text-xs text-slate-600">
          {qualifiers[price.qualifier]}
        </p>
      ) : null}
    </div>
  )
}
