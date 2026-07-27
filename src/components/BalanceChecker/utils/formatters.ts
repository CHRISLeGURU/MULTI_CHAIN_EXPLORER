export const formatNumber = (num: string): string => {
  const number = parseFloat(num)
  if (number === 0) return '0'
  if (number < 0.000001) return '< 0.000001'
  return number.toLocaleString(undefined, { maximumFractionDigits: 6 })
}
