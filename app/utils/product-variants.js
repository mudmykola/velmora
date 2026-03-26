const COLOR_PATTERNS = ['color', 'colour', 'shade', 'колір', 'цвет']
const SIZE_PATTERNS = ['size', 'розмір', 'размер']

const normalizeOptionName = (value) => {
  return String(value || '').trim().toLowerCase()
}

const normalizeSelectionValue = (value) => {
  return String(value || '').trim()
}

const normalizeComparableValue = (value) => {
  return normalizeSelectionValue(value)
    .toLowerCase()
    .replace(/\s+/g, ' ')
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
  const normalizedColorKey = normalizeComparableValue(color)

  if (!normalizedColor) {
    return product?.sizeOptions || []
  }

  const variants = product?.variants || []
  const exactColorSizes = variants
    .filter((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return normalizeComparableValue(variantColor) === normalizedColorKey
    })
    .map((variant) => getSecondaryVariantOptionValue(variant, product))
    .filter(Boolean)

  if (exactColorSizes.length) {
    return [...new Set(exactColorSizes)]
  }

  const fallbackSizes = variants
    .filter((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return !variantColor
    })
    .map((variant) => getSecondaryVariantOptionValue(variant, product))
    .filter(Boolean)

  return [...new Set(fallbackSizes.length ? fallbackSizes : (product?.sizeOptions || []))]
}

export const resolveSelectedVariant = (product, selection = {}) => {
  const variants = product?.variants || []

  if (!variants.length) {
    return null
  }

  const normalizedColor = normalizeSelectionValue(selection.color)
  const normalizedSize = normalizeSelectionValue(selection.size)
  const normalizedColorKey = normalizeComparableValue(selection.color)
  const normalizedSizeKey = normalizeComparableValue(selection.size)
  const matchesSize = (variant) => {
    const variantSize = getSecondaryVariantOptionValue(variant, product)
    if (!normalizedSize) {
      return true
    }

    if (!variantSize) {
      return true
    }

    return normalizeComparableValue(variantSize) === normalizedSizeKey
  }

  if (normalizedColor) {
    const exactColorAndSizeMatch = variants.find((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return normalizeComparableValue(variantColor) === normalizedColorKey && matchesSize(variant)
    })

    if (exactColorAndSizeMatch) {
      return exactColorAndSizeMatch
    }

    const exactColorMatch = variants.find((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return normalizeComparableValue(variantColor) === normalizedColorKey
    })

    if (exactColorMatch) {
      return exactColorMatch
    }

    const noColorAndSizeMatch = variants.find((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return !variantColor && matchesSize(variant)
    })

    if (noColorAndSizeMatch) {
      return noColorAndSizeMatch
    }

    const noColorMatch = variants.find((variant) => {
      const variantColor = findVariantOptionValue(variant, COLOR_PATTERNS)
      return !variantColor
    })

    return noColorMatch || variants[0]
  }

  const exactSizeMatch = variants.find((variant) => matchesSize(variant))
  return exactSizeMatch || variants[0]
}
