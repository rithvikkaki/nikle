import type { ReactNode } from 'react'
import {
  checkCard,
  codBlockedReason,
  otherBanks,
  quickBanks,
  upiApps,
  type Method,
  type PaymentForm,
  type UpiChoice,
} from '../lib/payment'
import { checkUpi, digitsOnly, formatCardNumber, formatExpiry, getCardBrand } from '../lib/validation'
import { Field } from './Field'

interface Props {
  form: PaymentForm
  payable: number
  onChange: (changes: Partial<PaymentForm>) => void
}

export function PaymentPicker({ form, payable, onChange }: Props) {
  const option = (method: Method, label: string, children: ReactNode, blocked = '') => (
    <div className={`method ${form.method === method ? 'is-open' : ''}`}>
      <label className="choice">
        <input type="radio" name="method" checked={form.method === method} disabled={blocked !== ''} onChange={() => onChange({ method })} />
        <span>
          <b>{label}</b>
          {blocked && <span className="field-hint"> {blocked}</span>}
        </span>
      </label>
      {form.method === method && children}
    </div>
  )

  return (
    <section>
      <h2>Pay with</h2>
      {option('upi', 'UPI', <UpiFields form={form} onChange={onChange} />)}
      {option('card', 'Credit or debit card', <CardFields card={form.card} onChange={(card) => onChange({ card })} />)}
      {option('netbanking', 'Net banking', <BankFields bank={form.bank} onChange={(bank) => onChange({ bank })} />)}
      {option('cod', 'Cash on delivery', <p className="method-body">Keep the exact amount ready. You can try everything on first.</p>, codBlockedReason(payable))}
    </section>
  )
}

function UpiFields({ form, onChange }: Pick<Props, 'form' | 'onChange'>) {
  const choices: UpiChoice[] = [...upiApps, 'UPI ID']
  return (
    <div className="method-body">
      <fieldset className="tiles">
        <legend className="sr-only">UPI app</legend>
        {choices.map((choice) => (
          <label key={choice}>
            <input type="radio" name="upi" checked={form.upiChoice === choice} onChange={() => onChange({ upiChoice: choice })} />
            <span>{choice}</span>
          </label>
        ))}
      </fieldset>
      {form.upiChoice === 'UPI ID' && (
        <Field
          label="Your UPI ID"
          placeholder="name@bank"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          inputMode="email"
          value={form.upiId}
          error={checkUpi(form.upiId)}
          hint="Demo tip: fail@upi shows a declined payment."
          onChange={(upiId) => onChange({ upiId })}
        />
      )}
    </div>
  )
}

function CardFields({ card, onChange }: { card: PaymentForm['card']; onChange: (card: PaymentForm['card']) => void }) {
  const errors = checkCard(card)
  const brand = getCardBrand(card.number)
  const set = (key: keyof typeof card, value: string) => onChange({ ...card, [key]: value })
  return (
    <div className="method-body form-grid">
      <p className="field-hint">Don't use a real card. Try 4111 1111 1111 1111 with any future date and CVV.</p>
      <div className="card-number">
        <Field label="Card number" inputMode="numeric" autoComplete="off" placeholder="0000 0000 0000 0000" value={card.number} error={errors.number} onChange={(value) => set('number', formatCardNumber(value))} />
        {brand && <span className="card-brand-name">{brand}</span>}
      </div>
      <div className="field-pair">
        <Field label="Expiry" inputMode="numeric" autoComplete="off" placeholder="MM/YY" value={card.expiry} error={errors.expiry} onChange={(value) => set('expiry', formatExpiry(value))} />
        <Field label="CVV" type="password" inputMode="numeric" autoComplete="off" placeholder="123" value={card.cvv} error={errors.cvv} onChange={(value) => set('cvv', digitsOnly(value).slice(0, 3))} />
      </div>
      <Field label="Name on card" autoComplete="off" value={card.name} error={errors.name} onChange={(value) => set('name', value)} />
    </div>
  )
}

function BankFields({ bank, onChange }: { bank: string; onChange: (bank: string) => void }) {
  return (
    <div className="method-body">
      <fieldset className="tiles">
        <legend className="sr-only">Popular banks</legend>
        {quickBanks.map((name) => (
          <label key={name}>
            <input type="radio" name="bank" checked={bank === name} onChange={() => onChange(name)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <label className="field">
        All banks
        <select value={bank} onChange={(event) => onChange(event.target.value)}>
          <option value="">Choose a bank</option>
          {[...quickBanks, ...otherBanks].sort().map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
