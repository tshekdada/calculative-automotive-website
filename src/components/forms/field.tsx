import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

import { classNames } from '@/lib/class-names'

type FieldShellProps = Readonly<{
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}>

function FieldShell({
  children,
  error,
  hint,
  id,
  label,
  required = false,
}: FieldShellProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-navy-900 block font-medium">
        {label}
        {required ? (
          <>
            <span className="ml-1 text-red-700" aria-hidden="true">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-sm text-slate-600">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="flex gap-1.5 text-sm text-red-700">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      ) : null}
    </div>
  )
}

const controlClassName =
  'min-h-12 w-full rounded-card border-[1.5px] border-slate-100 bg-white px-3.5 py-3 text-base text-navy-900 placeholder:text-slate-400 focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/20'

function describedBy(
  id: string,
  hint: string | undefined,
  error: string | undefined,
): string | undefined {
  if (error) return `${id}-error`
  if (hint) return `${id}-hint`
  return undefined
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id: string
  label: string
  hint?: string
  error?: string
}

export function TextField({
  className,
  error,
  hint,
  id,
  label,
  required,
  ...props
}: TextFieldProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={classNames(
          controlClassName,
          error && 'border-red-700',
          className,
        )}
        {...props}
      />
    </FieldShell>
  )
}

type TextareaFieldProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'id'
> & {
  id: string
  label: string
  hint?: string
  error?: string
}

export function TextareaField({
  className,
  error,
  hint,
  id,
  label,
  required,
  rows = 4,
  ...props
}: TextareaFieldProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <textarea
        id={id}
        required={required}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={classNames(
          controlClassName,
          'resize-y',
          error && 'border-red-700',
          className,
        )}
        {...props}
      />
    </FieldShell>
  )
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  id: string
  label: string
  hint?: string
  error?: string
}

export function SelectField({
  children,
  className,
  error,
  hint,
  id,
  label,
  required,
  ...props
}: SelectFieldProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={classNames(
          controlClassName,
          error && 'border-red-700',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  )
}

type CheckboxFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'type'
> & {
  id: string
  label: ReactNode
  error?: string
}

export function CheckboxField({
  className,
  error,
  id,
  label,
  ...props
}: CheckboxFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-navy-900 flex min-h-11 cursor-pointer items-center gap-3"
      >
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={classNames(
            'accent-navy-700 size-5 shrink-0 rounded-sm border-slate-200',
            className,
          )}
          {...props}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
