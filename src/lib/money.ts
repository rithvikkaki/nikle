const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** 12499 -> "₹12,499", 100000 -> "₹1,00,000" */
export const formatINR = (amount: number) => rupees.format(amount)

export const percentOff = (mrp: number, price: number) => Math.round(((mrp - price) / mrp) * 100)
