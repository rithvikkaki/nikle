import { useRef, useState, type FormEvent } from 'react'
import { useAddresses } from '../state/useAddresses'
import { checkName, checkPhone, checkPin, checkRequired, digitsOnly } from '../lib/validation'
import type { Address } from '../types'
import { Field } from './Field'

interface Props {
  book: ReturnType<typeof useAddresses>
  /** Which part is open. Checkout blocks Pay while a new address is half typed. */
  mode: 'view' | 'choose' | 'add'
  onMode: (mode: Props['mode']) => void
}

export function AddressPicker({ book, mode, onMode }: Props) {
  const { addresses, selected, select, add } = book
  const title = useRef<HTMLHeadingElement>(null)

  // Each mode has different buttons, so focus goes to the one thing that stays.
  function change(next: Props['mode']) {
    onMode(next)
    title.current?.focus()
  }

  return (
    <section className="panel">
      <div className="panel-title">
        <h2 ref={title} tabIndex={-1}>
          Deliver to
        </h2>
        {mode === 'view' && (
          <button type="button" className="text-button" onClick={() => change('choose')}>
            Change<span className="sr-only"> address</span>
          </button>
        )}
      </div>

      {mode === 'view' && <AddressText address={selected} />}

      {mode === 'choose' && (
        <>
          <fieldset className="choices">
            <legend className="sr-only">Saved addresses</legend>
            {addresses.map((address) => (
              <label key={address.id} className="choice">
                <input type="radio" name="address" checked={address.id === selected.id} onChange={() => select(address.id)} />
                <AddressText address={address} />
              </label>
            ))}
          </fieldset>
          <div className="button-row">
            <button type="button" className="button" onClick={() => change('view')}>
              Deliver here
            </button>
            <button type="button" className="button button-outline" onClick={() => change('add')}>
              Add a new address
            </button>
          </div>
        </>
      )}

      {mode === 'add' && (
        <AddressForm
          onCancel={() => change('view')}
          onSave={(address) => {
            add(address)
            change('view')
          }}
        />
      )}
    </section>
  )
}

function AddressText({ address }: { address: Address }) {
  return (
    <span className="address">
      <b>
        {address.label}: {address.name}
      </b>
      <br />
      {address.line}, {address.city} {address.pin}
      <br />
      +91 {address.phone}
    </span>
  )
}

function AddressForm({ onSave, onCancel }: { onSave: (address: Address) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ name: '', phone: '', line: '', city: 'Mumbai', pin: '' })
  const [tried, setTried] = useState(false)
  const set = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }))

  const errors = {
    name: checkName(form.name),
    phone: checkPhone(form.phone),
    line: checkRequired(form.line, 'the flat, building and street'),
    city: checkRequired(form.city, 'the city'),
    pin: checkPin(form.pin),
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const firstBad = Object.entries(errors).find(([, error]) => error)?.[0]
    if (firstBad) {
      setTried(true)
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    onSave({ ...form, id: `new-${Date.now()}`, label: 'New address' })
  }

  return (
    <form onSubmit={submit} noValidate className="form-grid">
      <Field label="Full name" name="name" autoComplete="name" value={form.name} error={errors.name} showError={tried} onChange={set('name')} />
      <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={form.phone} error={errors.phone} showError={tried} onChange={(value) => set('phone')(digitsOnly(value).slice(0, 10))} />
      <Field label="Flat, building and street" name="line" autoComplete="street-address" value={form.line} error={errors.line} showError={tried} onChange={set('line')} />
      <Field label="City" name="city" autoComplete="address-level2" value={form.city} error={errors.city} showError={tried} onChange={set('city')} />
      <Field label="PIN code" name="pin" inputMode="numeric" autoComplete="postal-code" value={form.pin} error={errors.pin} showError={tried} onChange={(value) => set('pin')(digitsOnly(value).slice(0, 6))} />
      <div className="button-row">
        <button type="submit" className="button">
          Save and deliver here
        </button>
        <button type="button" className="button button-outline" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
