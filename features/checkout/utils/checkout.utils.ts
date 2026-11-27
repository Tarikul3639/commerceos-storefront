export const formatCheckoutMoney = (value: number | string) =>
  Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })
