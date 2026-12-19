import { describe, expect, it } from 'vitest'
import { codBlockedReason, describePayment, emptyPayment, isPaymentReady, mockCharge, type PaymentForm } from './payment'

const now = new Date('2026-12-20T09:00:00')
const form = (changes: Partial<PaymentForm>): PaymentForm => ({ ...emptyPayment, ...changes })
const card = { number: '4111 1111 1111 1111', expiry: '12/28', cvv: '123', name: 'Asha Rao' }

describe('when Pay is enabled', () => {
  it('UPI needs an app, or an ID that looks right', () => {
    expect(isPaymentReady(form({ upiChoice: 'PhonePe' }), 500, now)).toBe(true)
    expect(isPaymentReady(form({ upiChoice: 'UPI ID', upiId: 'asha' }), 500, now)).toBe(false)
    expect(isPaymentReady(form({ upiChoice: 'UPI ID', upiId: 'asha@okaxis' }), 500, now)).toBe(true)
  })
  it('a card needs every field', () => {
    expect(isPaymentReady(form({ method: 'card', card }), 500, now)).toBe(true)
    expect(isPaymentReady(form({ method: 'card', card: { ...card, cvv: '12' } }), 500, now)).toBe(false)
    expect(isPaymentReady(form({ method: 'card', card: { ...card, expiry: '11/26' } }), 500, now)).toBe(false)
  })
  it('net banking needs a bank', () => {
    expect(isPaymentReady(form({ method: 'netbanking' }), 500, now)).toBe(false)
    expect(isPaymentReady(form({ method: 'netbanking', bank: 'HDFC Bank' }), 500, now)).toBe(true)
  })
  it('cash stops at ₹5,000', () => {
    expect(isPaymentReady(form({ method: 'cod' }), 4999, now)).toBe(true)
    expect(isPaymentReady(form({ method: 'cod' }), 5000, now)).toBe(false)
    expect(codBlockedReason(5000)).toMatch('₹5,000')
  })
})

it('never puts a full card number on the receipt', () => {
  expect(describePayment(form({ method: 'card', card }))).toBe('Visa ending 1111')
})

it('fails for the test UPI ID and test card, and works otherwise', async () => {
  expect(await mockCharge(form({ upiChoice: 'UPI ID', upiId: ' Fail@UPI ' }), 0)).toMatchObject({ ok: false })
  expect(await mockCharge(form({ method: 'card', card: { ...card, number: '4000 0000 0000 0002' } }), 0)).toMatchObject({ ok: false })
  expect(await mockCharge(form({}), 0)).toEqual({ ok: true })
})
