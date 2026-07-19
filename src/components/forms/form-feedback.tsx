import type { ReactNode } from 'react'

type FormErrorSummaryProps = Readonly<{
  title?: string
  errors: readonly string[]
}>

export function FormErrorSummary({
  errors,
  title = 'Please correct the following',
}: FormErrorSummaryProps) {
  if (errors.length === 0) return null

  return (
    <div
      className="rounded-card border border-red-700 bg-red-50 p-4 text-red-700"
      role="alert"
      tabIndex={-1}
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </div>
  )
}

type SuccessPanelProps = Readonly<{
  title: string
  children: ReactNode
}>

export function SuccessPanel({ children, title }: SuccessPanelProps) {
  return (
    <div
      className="rounded-card border border-green-700 bg-green-50 p-5 text-green-700"
      role="status"
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-2">{children}</div>
    </div>
  )
}

type FormSectionProps = Readonly<{
  title: string
  description?: string
  children: ReactNode
}>

export function FormSection({
  children,
  description,
  title,
}: FormSectionProps) {
  return (
    <fieldset className="space-y-5">
      <legend className="font-display text-navy-900 text-xl font-semibold">
        {title}
      </legend>
      {description ? (
        <p className="text-sm text-slate-600">{description}</p>
      ) : null}
      {children}
    </fieldset>
  )
}
