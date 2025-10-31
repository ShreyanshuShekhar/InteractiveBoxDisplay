export const validateNumberInput = (
  value: string,
  min: number,
  max: number
): string => {
  const num = parseInt(value)
  
  if (isNaN(num)) {
    return 'Please enter a valid number'
  }
  
  if (num < min || num > max) {
    return `Number must be between ${min} and ${max} (inclusive)`
  }
  
  return ''
}

export const calculateCShapePositions = (
  count: number
): { row: number; col: number }[] => {
  const positions: { row: number; col: number }[] = []
  
  if (count < 5) return positions
  
  const topBottomCount = Math.ceil((count - 1) / 3)
  const middleCount = Math.max(1, count - (2 * topBottomCount))
  
  for (let i = 0; i < topBottomCount; i++) {
    positions.push({ row: 0, col: i })
  }
  
  for (let i = 1; i < middleCount + 1; i++) {
    positions.push({ row: i, col: 0 })
  }
  
  for (let i = 0; i < topBottomCount; i++) {
    if (positions.length < count) {
      positions.push({ row: middleCount + 1, col: i })
    }
  }
  
  return positions.slice(0, count)
}
