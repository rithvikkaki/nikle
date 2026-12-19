import { formatINR } from './money'
import { COD_LIMIT } from './pricing'
import { checkCardNumber, checkCvv, checkExpiry, checkName, checkUpi, digitsOnly, getCardBrand } from './validation'

export type Method = 'upi' | 'card' | 'netbanking' | 'cod'

export const upiApps = ['Google Pay', 'PhonePe', 'Paytm'] as const
export type UpiChoice = (typeof upiApps)[number] | 'UPI ID'

export const quickBanks = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank']
export const otherBanks = ['Bank of Baroda', 'Canara Bank', 'Federal Bank', 'IDFC First Bank', 'Indian Bank', 'IndusInd Bank', 'Kotak Mahindra Bank', 'Punjab National Bank', 'Union Bank of India', 'Yes Bank']

export interface PaymentForm {
  method: Method
  upiChoice: UpiChoice
  upiId: string
  card: { number: string; expiry: string; cvv: string; name: string }
  bank: string
}

export const emptyPayment: PaymentForm = {
  method: 'upi',
  upiChoice: 'Google Pay',
  upiId: '',
  card: { number: '', expiry: '', cvv: '', name: '' },
  bank: '',
}

export const isMethod = (value: unknown): value is Method =>
  value === 'upi' || value === 'card' || value === 'netbanking' || value === 'cod'

export const codBlockedReason = (payable: number) =>
  payable < COD_LIMIT ? '' : `Only for orders under ${formatINR(COD_LIMIT)}.`

export const checkCard = (card: PaymentForm['card'], now = new Date()) => ({
  number: checkCardNumber(card.number),
  expiry: checkExpiry(card.expiry, now),
  cvv: checkCvv(card.cvv),
  name: checkName(card.name),
})

/** The Pay button is enabled only when this is true. */
export function isPaymentReady(form: PaymentForm, payable: number, now = new Date()) {
  switch (form.method) {
    case 'upi':
      return form.upiChoice !== 'UPI ID' || checkUpi(form.upiId) === ''
    case 'card':
      return Object.values(checkCard(form.card, now)).every((error) => error === '')
    case 'netbanking':
      return form.bank !== ''
    case 'cod':
      return codBlockedReason(payable) === ''
  }
}

/** What the receipt says. Never more than the last four digits of a card. */
export function describePayment({ method, upiChoice, upiId, card, bank }: PaymentForm) {
  switch (method) {
    case 'upi':
      return upiChoice === 'UPI ID' ? `UPI (${upiId.trim()})` : upiChoice
    case 'card':
      return `${getCardBrand(card.number)} ending ${digitsOnly(card.number).slice(-4)}`
    case 'netbanking':
      return `${bank} net banking`
    case 'cod':
      return 'Cash on delivery'
  }
}

export type ChargeResult = { ok: true } | { ok: false; reason: string }

/** Use these to see a payment fail. */
export const FAILING_UPI = 'fail@upi'
export const FAILING_CARD = '4000000000000002'

/** Stands in for a payment gateway. Nothing leaves the browser. */
export async function mockCharge(form: PaymentForm, waitMs = 1800): Promise<ChargeResult> {
  await new Promise((resolve) => setTimeout(resolve, waitMs))
  if (form.method === 'upi' && form.upiChoice === 'UPI ID' && form.upiId.trim().toLowerCase() === FAILING_UPI) {
    return { ok: false, reason: 'Your UPI app declined the request. No money was taken. Try again or pick another way to pay.' }
  }
  if (form.method === 'card' && digitsOnly(form.card.number) === FAILING_CARD) {
    return { ok: false, reason: 'Your bank declined this card. No money was taken. Try again or pick another way to pay.' }
  }
  return { ok: true }
}
