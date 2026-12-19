/** Each check returns an error message, or '' when the value is fine. */

export const digitsOnly = (value: string) => value.replace(/\D/g, '')

export function checkUpi(value: string) {
  if (!value.trim()) return 'Enter your UPI ID.'
  // name@bank: 2 or more characters, then a bank handle of letters and numbers
  return /^[a-z0-9._-]{2,256}@[a-z][a-z0-9]{1,63}$/i.test(value.trim()) ? '' : 'A UPI ID looks like name@bank.'
}

export type CardBrand = 'Visa' | 'Mastercard' | 'RuPay'

/** The first digits of a card number say which network it belongs to. */
export function getCardBrand(number: string): CardBrand | null {
  const digits = digitsOnly(number)
  if (/^4/.test(digits)) return 'Visa'
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(digits)) return 'Mastercard'
  if (/^(60|65|81|82|508)/.test(digits)) return 'RuPay'
  return null
}

export const formatCardNumber = (value: string) =>
  digitsOnly(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')

export function formatExpiry(value: string) {
  let digits = digitsOnly(value).slice(0, 4)
  // No month starts with 2 to 9, so typing "5" means "05".
  if (/^[2-9]/.test(digits)) digits = `0${digits}`.slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

/** The Luhn check: catches most typing mistakes in a card number. */
function passesLuhn(digits: string) {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let digit = Number(digits[digits.length - 1 - i])
    // From the right, every second digit is doubled.
    if (i % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return sum % 10 === 0
}

export function checkCardNumber(value: string) {
  const digits = digitsOnly(value)
  if (!digits) return 'Enter your card number.'
  if (digits.length < 16) return 'A card number has 16 digits.'
  if (!getCardBrand(digits)) return 'We accept Visa, Mastercard and RuPay.'
  return passesLuhn(digits) ? '' : "That number doesn't look right. Check each digit."
}

export function checkExpiry(value: string, now = new Date()) {
  const match = /^(\d{2})\/(\d{2})$/.exec(value)
  if (!match) return 'Use MM/YY.'
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return 'The month must be 01 to 12.'
  // Day 0 of the next month is the last day of this one.
  const lastDay = new Date(year, month, 0, 23, 59, 59)
  if (lastDay < now) return 'This card has expired.'
  return year > now.getFullYear() + 20 ? 'Check the year.' : ''
}

export const checkCvv = (value: string) => (/^\d{3}$/.test(value) ? '' : 'Enter the 3 digits on the back.')

export const checkName = (value: string) => (value.trim().length >= 2 ? '' : 'Enter the full name.')

export const checkPhone = (value: string) =>
  /^[6-9]\d{9}$/.test(value) ? '' : 'Enter a 10-digit Indian mobile number.'

export const checkPin = (value: string) => (/^[1-9]\d{5}$/.test(value) ? '' : 'Enter a 6-digit PIN code.')

export const checkRequired = (value: string, what: string) => (value.trim().length >= 3 ? '' : `Enter ${what}.`)
