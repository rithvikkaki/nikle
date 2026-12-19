import { describe, expect, it } from 'vitest'
import { checkCardNumber, checkExpiry, checkPhone, checkPin, checkUpi, formatCardNumber, formatExpiry, getCardBrand } from './validation'

const now = new Date('2026-12-20T09:00:00')

describe('UPI', () => {
  it.each(['rithvik@okaxis', 'fail@upi', 'a.b-c_1@ybl'])('accepts %s', (id) => expect(checkUpi(id)).toBe(''))
  it.each(['', 'rithvik', '@upi', 'me@', 'me@mail.com', 'two words@upi'])('rejects "%s"', (id) =>
    expect(checkUpi(id)).not.toBe(''),
  )
})

describe('card', () => {
  it('detects the brand', () => {
    expect(getCardBrand('4111')).toBe('Visa')
    expect(getCardBrand('5555')).toBe('Mastercard')
    expect(getCardBrand('2221')).toBe('Mastercard')
    expect(getCardBrand('6521')).toBe('RuPay')
    expect(getCardBrand('9')).toBeNull()
  })
  it('groups digits in fours and stops at 16', () => {
    expect(formatCardNumber('41111')).toBe('4111 1')
    expect(formatCardNumber('4111-1111-1111-1111-99')).toBe('4111 1111 1111 1111')
  })
  it('spots a wrong digit', () => {
    expect(checkCardNumber('4111 1111 1111 1111')).toBe('')
    expect(checkCardNumber('4111 1111 1111 1112')).toMatch("doesn't look right")
    expect(checkCardNumber('4111')).toMatch('16 digits')
  })
  it('formats and checks the expiry', () => {
    expect(formatExpiry('5')).toBe('05')
    expect(formatExpiry('1228')).toBe('12/28')
    expect(checkExpiry('12/26', now)).toBe('')
    expect(checkExpiry('11/26', now)).toMatch('expired')
    expect(checkExpiry('13/28', now)).toMatch('month')
  })
})

it('checks address fields', () => {
  expect(checkPhone('9876543210')).toBe('')
  expect(checkPhone('1234567890')).not.toBe('')
  expect(checkPin('522001')).toBe('')
  expect(checkPin('022001')).not.toBe('')
})
