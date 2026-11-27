export const WA_NUMBER = '91XXXXXXXXXX'
export const UPI_ID = 'yourname@upi'

export const SHIPPING_FEE = 60
export const FREE_SHIPPING_ABOVE = 999
export const calcShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE