export const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim().length > 0
}

export const isValidNumber = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value)
}

export const isValidInteger = (value: unknown): value is number => {
  return isValidNumber(value) && Number.isInteger(value)
}

export const toNumberOrNaN = (value: unknown): number => {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value.trim() !== '') return Number(value)
  return Number.NaN
}
