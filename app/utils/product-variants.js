const COLOR_PATTERNS = ['color', 'colour', 'shade', 'колір', 'цвет']
const SIZE_PATTERNS = ['size', 'розмір', 'размер']

const normalizeOptionName = (value) => {
  return String(value || '').trim().toLowerCase()
}

const normalizeSelectionValue = (value) => {
  return String(value || '').trim()
}

export const findVariantOptionValue = (variant, patterns = []) => {
  const option = (variant?.selectedOptions || []).find((item) => {
    const optionName = normalizeOptionName(item.name)
    return patterns.some((pattern) => optionName.includes(pattern))
  })

  return normalizeSelectionValue(option?.value)
}

const matchesPatterns = (value, patterns = []) => {
  const optionName = normalizeOptionName(value)
  return patterns.some((pattern) => optionName.includes(pattern))
}

const getSecondaryProductOption = (product) => {
  const options = product?.options || []
  return options.find((option) => matchesPatterns(option?.name, SIZE_PATTERNS))
    || options.find((option) => !matchesPatterns(option?.name, COLOR_PATTERNS))
    || null
}

const getSecondaryVariantOptionValue = (variant, product) => {
  const secondaryOption = getSecondaryProductOption(product)

  if (secondaryOption?.name) {
    const matchedByName = (variant?.selectedOptions || []).find((item) => item.name === secondaryOption.name)

    if (matchedByName?.value) {
      return normalizeSelectionValue(matchedByName.value)
    }
  }

  return findVariantOptionValue(variant, SIZE_PATTERNS)
}

export const getSecondaryOptionLabel = (product) => {
  return normalizeSelectionValue(getSecondaryProductOption(product)?.name)
}

export const buildInitialVariantSelection = (product) => {
  const variant = (product?.variants || []).find((item) => item.availableForSale) || product?.variants?.[0] || null

  return {
    color: findVariantOptionValue(variant, COLOR_PATTERNS) || product?.colorOptions?.[0] || '',
    size: getSecondaryVariantOptionValue(variant, product) || product?.sizeOptions?.[0] || ''
  }
}

export const getAvailableSizesForColor = (product, color) => {
  const normalizedColor = normalizeSelectionValue(color)

  if (!normalizedColor) {
    return product?.sizeOptions || []
  }

  const sizes = (product?.variants || [])
    .filter((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return !variantColor || variantColor === normalizedColor
    })
    .map((variant) => getSecondaryVariantOptionValue(variant, product))
    .filter(Boolean)

  return [...new Set(sizes.length ? sizes : (product?.sizeOptions || []))]
}

export const resolveSelectedVariant = (product, selection = {}) => {
  const variants = product?.variants || []

  if (!variants.length) {
    return null
  }

  const normalizedColor = normalizeSelectionValue(selection.color)
  const normalizedSize = normalizeSelectionValue(selection.size)

  const exactMatch = variants.find((variant) => {
    const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
    const variantSize = getSecondaryVariantOptionValue(variant, product)

    const colorMatches = !normalizedColor || !variantColor || variantColor === normalizedColor
    const sizeMatches = !normalizedSize || !variantSize || variantSize === normalizedSize

    return colorMatches && sizeMatches
  })

  if (exactMatch) {
    return exactMatch
  }

  const colorMatch = variants.find((variant) => {
    const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
    return !normalizedColor || !variantColor || variantColor === normalizedColor
  })

  return colorMatch || variants[0]
}
