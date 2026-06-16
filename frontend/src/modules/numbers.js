export const only_numbers_with_limit = (vl, min, max) => {
  const str = String(vl ?? '')
  const num = Number(str.replace(/[^0-9]/g, '')) || 0
  
  let result = num
  if (min !== undefined) result = Math.max(result, min)
  if (max !== undefined) result = Math.min(result, max)
  
  return result
}