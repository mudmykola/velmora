import { HOME_PRODUCTS_BY_COLLECTION_QUERY } from '../../graphql/shopify/queries/home-products-by-collection'
import { PAGES_BY_HANDLES_QUERY } from '../../graphql/shopify/queries/pages-by-handles'
import { PRODUCT_BY_HANDLE_QUERY } from '../../graphql/shopify/queries/product-by-handle'
import { shopifyFetch } from '../../utils/shopify'

const COLOR_PATTERNS = ['color', 'colour', 'shade', 'колір', 'цвет']
const SIZE_PATTERNS = ['size', 'розмір', 'размер']

const normalizeProductOption = (option) => {
  if (!option?.name) {
    return null
  }

  const optionValues = Array.isArray(option.optionValues) ? option.optionValues : []

  const valuesFromOptionValues = optionValues
    .map((item) => (item?.name ? String(item.name).trim() : ''))
    .filter(Boolean)

  const valuesFromLegacyField = Array.isArray(option.values)
    ? option.values
        .filter(Boolean)
        .map((value) => String(value).trim())
        .filter(Boolean)
    : []

  const values = valuesFromOptionValues.length ? valuesFromOptionValues : valuesFromLegacyField

  if (!values.length) {
    return null
  }

  const swatches = optionValues.reduce((acc, item) => {
    const optionName = item?.name ? String(item.name).trim() : ''

    if (!optionName) {
      return acc
    }

    const colorValue = item?.swatch?.color
    const normalizedColor = typeof colorValue === 'string' ? colorValue.trim() : ''

    if (normalizedColor) {
      acc[optionName] = normalizedColor
    }

    return acc
  }, {})

  return {
    name: option.name,
    values,
    swatches
  }
}

const normalizeProductVariant = (variant, productTitle) => {
  if (!variant?.id) {
    return null
  }

  const selectedOptions = Array.isArray(variant.selectedOptions)
    ? variant.selectedOptions
        .filter((item) => item?.name && item?.value)
        .map((item) => ({
          name: item.name,
          value: String(item.value).trim()
        }))
    : []

  const compareAtPrice = {
    amount: variant.compareAtPrice?.amount || null,
    currencyCode: variant.compareAtPrice?.currencyCode || null
  }

  const price = {
    amount: variant.price?.amount || null,
    currencyCode: variant.price?.currencyCode || null
  }

  return {
    id: variant.id,
    title: variant.title || productTitle,
    sku: variant.sku || '',
    availableForSale: Boolean(variant.availableForSale),
    image: variant.image?.url
      ? {
          url: variant.image.url,
          altText: variant.image.altText || productTitle,
          width: variant.image.width || null,
          height: variant.image.height || null
        }
      : null,
    selectedOptions,
    price,
    compareAtPrice: Number(compareAtPrice.amount) > Number(price.amount) ? compareAtPrice : null
  }
}

const findProductOption = (options, patterns = []) => {
  return options.find((option) => {
    const normalizedName = option.name.toLowerCase()
    return patterns.some((pattern) => normalizedName.includes(pattern))
  }) || null
}

const findSecondaryOption = (options = []) => {
  return options.find((option) => {
    const normalizedName = option.name.toLowerCase()
    return !COLOR_PATTERNS.some((pattern) => normalizedName.includes(pattern))
  }) || null
}

const findProductOptionValues = (option) => {
  return option?.values || []
}

const inferOptionValuesFromVariants = (variants = [], optionName = '') => {
  if (!optionName) {
    return []
  }

  const values = variants
    .map((variant) => {
      const selectedOption = (variant.selectedOptions || []).find((item) => item.name === optionName)
      return selectedOption?.value ? String(selectedOption.value).trim() : ''
    })
    .filter(Boolean)

  return [...new Set(values)]
}

const buildColorSwatches = (colorOption, variants = []) => {
  if (!colorOption) {
    return {}
  }

  const swatches = { ...(colorOption.swatches || {}) }
  const colorOptionName = colorOption.name

  const colorValues = Array.isArray(colorOption.values) ? colorOption.values : []

  colorValues.forEach((colorValue) => {
    if (!colorValue || swatches[colorValue]) {
      return
    }

    const matchedVariant = variants.find((variant) => {
      return (variant.selectedOptions || []).some((option) => {
        return option.name === colorOptionName && option.value === colorValue
      })
    })

    const variantImageUrl = matchedVariant?.image?.url
    if (variantImageUrl) {
      swatches[colorValue] = `image:${variantImageUrl}`
    }
  })

  return swatches
}

const normalizeString = (value) => {
  return value == null ? '' : String(value).trim()
}

const readRichTextNodes = (nodes = []) => {
  if (!Array.isArray(nodes)) {
    return ''
  }

  return nodes
    .map((node) => {
      if (!node || typeof node !== 'object') {
        return ''
      }

      if (node.type === 'text') {
        return normalizeString(node.value)
      }

      const childText = readRichTextNodes(node.children || [])
      return normalizeString(childText)
    })
    .filter(Boolean)
    .join(' ')
    .trim()
}

const normalizeMetafieldContent = (metafield) => {
  const rawValue = normalizeString(metafield?.value)

  if (!rawValue) {
    return ''
  }

  if (!(rawValue.startsWith('{') || rawValue.startsWith('['))) {
    return rawValue
  }

  try {
    const parsed = JSON.parse(rawValue)
    const rootChildren = Array.isArray(parsed?.children)
      ? parsed.children
      : Array.isArray(parsed)
        ? parsed
        : []

    if (!rootChildren.length) {
      return rawValue
    }

    return rootChildren
      .map((node) => readRichTextNodes(node?.children || []))
      .filter(Boolean)
      .join('\n')
      .trim()
  } catch {
    return rawValue
  }
}

const stripHtml = (value = '') => {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const normalizeCharacteristicsFromMetaobjects = (metafield) => {
  const nodes = Array.isArray(metafield?.references?.nodes) ? metafield.references.nodes : []

  return nodes
    .map((node, index) => {
      const fields = Array.isArray(node?.fields) ? node.fields : []

      const fieldValueByKeys = (keys = []) => {
        const matchedField = fields.find((field) => keys.includes(normalizeString(field?.key).toLowerCase()))
        return normalizeString(matchedField?.value)
      }

      const label = fieldValueByKeys(['label', 'name', 'title'])
      const value = fieldValueByKeys(['value', 'text', 'content', 'description'])
      const orderValue = fieldValueByKeys(['order', 'position', 'sort'])
      const order = Number.isFinite(Number(orderValue)) ? Number(orderValue) : null

      if (!label || !value) {
        return null
      }

      return {
        label,
        value,
        order,
        index
      }
    })
    .filter(Boolean)
}

const normalizeCharacteristicsFromJson = (metafield) => {
  const rawValue = normalizeString(metafield?.value)

  if (!rawValue.startsWith('[') || !rawValue.endsWith(']')) {
    return []
  }

  try {
    const parsed = JSON.parse(rawValue)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .map((item, index) => {
        const label = normalizeString(item?.label || item?.name || item?.title)
        const value = normalizeString(item?.value || item?.text || item?.content || item?.description)
        const orderValue = normalizeString(item?.order || item?.position || item?.sort)
        const order = Number.isFinite(Number(orderValue)) ? Number(orderValue) : null

        if (!label || !value) {
          return null
        }

        return {
          label,
          value,
          order,
          index
        }
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

const normalizeProductCharacteristics = (product) => {
  const metafield = product?.characteristicsMetafield || product?.specsMetafield || null

  if (!metafield) {
    return []
  }

  const fromMetaobjects = normalizeCharacteristicsFromMetaobjects(metafield)
  const baseItems = fromMetaobjects.length ? fromMetaobjects : normalizeCharacteristicsFromJson(metafield)

  return baseItems
    .sort((a, b) => {
      const orderA = a.order == null ? Number.POSITIVE_INFINITY : a.order
      const orderB = b.order == null ? Number.POSITIVE_INFINITY : b.order

      if (orderA !== orderB) {
        return orderA - orderB
      }

      return a.index - b.index
    })
    .map((item) => ({
      label: item.label,
      value: item.value,
      order: item.order
    }))
}

const normalizeProductDetailContent = (product, pages = {}) => {
  const setIncludesMetaobjectItems = normalizeCharacteristicsFromMetaobjects(product?.setIncludesMetafield)
  const setIncludesMetaobjectContent = setIncludesMetaobjectItems
    .sort((a, b) => {
      const orderA = a.order == null ? Number.POSITIVE_INFINITY : a.order
      const orderB = b.order == null ? Number.POSITIVE_INFINITY : b.order

      if (orderA !== orderB) {
        return orderA - orderB
      }

      return a.index - b.index
    })
    .map((item) => `${item.label}: ${item.value}`)
    .join('\n')
    .trim()

  const materialsCareContent = [
    normalizeMetafieldContent(product?.materialsCareMetafield),
    setIncludesMetaobjectContent || normalizeMetafieldContent(product?.setIncludesMetafield)
  ].filter(Boolean).join('\n\n').trim()

  const deliveryPageContent = stripHtml(pages?.deliveryPage?.body || '')
  const returnsPageContent = stripHtml(pages?.returnsPage?.body || '')

  return {
    materialsCare: materialsCareContent,
    deliveryInfo: deliveryPageContent || normalizeMetafieldContent(product?.deliveryInfoMetafield),
    returnsInfo: returnsPageContent || normalizeMetafieldContent(product?.returnsInfoMetafield)
  }
}

export const normalizeShopifyProduct = (product, pages = {}) => {
  if (!product?.id || !product?.handle || !product?.title) {
    return null
  }

  const images = (product.images?.nodes || [])
    .map((image) => {
      if (!image?.url) {
        return null
      }

      return {
        url: image.url,
        altText: image.altText || product.title,
        width: image.width || null,
        height: image.height || null
      }
    })
    .filter(Boolean)

  const primaryImage = images[0] || (product.featuredImage
    ? {
        url: product.featuredImage.url,
        altText: product.featuredImage.altText || product.title,
        width: product.featuredImage.width || null,
        height: product.featuredImage.height || null
      }
    : null)

  const options = (product.options || [])
    .map(normalizeProductOption)
    .filter(Boolean)

  const variants = (product.variants?.nodes || [])
    .map((variant) => normalizeProductVariant(variant, product.title))
    .filter(Boolean)

  const colorOption = findProductOption(options, COLOR_PATTERNS)
  const secondaryOption = findProductOption(options, SIZE_PATTERNS) || findSecondaryOption(options)

  const price = {
    amount: product.priceRange?.minVariantPrice?.amount || null,
    currencyCode: product.priceRange?.minVariantPrice?.currencyCode || null
  }

  const compareAtPrice = {
    amount: product.compareAtPriceRange?.minVariantPrice?.amount || null,
    currencyCode: product.compareAtPriceRange?.minVariantPrice?.currencyCode || null
  }

  const hasValidCompareAtPrice = Number(compareAtPrice.amount) > Number(price.amount)
  const characteristics = normalizeProductCharacteristics(product)
  const detailContent = normalizeProductDetailContent(product, pages)

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    description: product.description || '',
    descriptionHtml: product.descriptionHtml || '',
    vendor: product.vendor || '',
    productType: product.productType || '',
    availableForSale: Boolean(product.availableForSale),
    image: primaryImage,
    images,
    tags: Array.isArray(product.tags) ? product.tags.filter(Boolean) : [],
    seo: {
      title: product.seo?.title || '',
      description: product.seo?.description || ''
    },
    options,
    variants,
    colorOptions: findProductOptionValues(colorOption),
    colorSwatches: buildColorSwatches(colorOption, variants),
    sizeOptions: findProductOptionValues(secondaryOption).length
      ? findProductOptionValues(secondaryOption)
      : inferOptionValuesFromVariants(variants, secondaryOption?.name),
    sizeOptionName: secondaryOption?.name || '',
    price,
    compareAtPrice: hasValidCompareAtPrice ? compareAtPrice : null,
    characteristics,
    detailContent,
    collections: Array.isArray(product.collections?.nodes)
      ? product.collections.nodes
          .filter((collection) => collection?.id && collection?.handle)
          .map((collection) => ({
            id: collection.id,
            handle: collection.handle,
            title: collection.title || collection.handle
          }))
      : []
  }
}

export const mapShopifyProductsConnection = (products = []) => {
  return products.map(normalizeShopifyProduct).filter(Boolean)
}

const getProductDetailPages = async () => {
  const config = typeof useRuntimeConfig === 'function' ? useRuntimeConfig() : {}
  const deliveryHandle = normalizeString(
    config.public?.shopifyDeliveryPageHandle || config.shopifyDeliveryPageHandle
  )
  const returnsHandle = normalizeString(
    config.public?.shopifyReturnsPageHandle || config.shopifyReturnsPageHandle
  )

  if (!deliveryHandle && !returnsHandle) {
    return { deliveryPage: null, returnsPage: null }
  }

  const data = await shopifyFetch({
    query: PAGES_BY_HANDLES_QUERY
  })

  const pages = Array.isArray(data?.pages?.nodes) ? data.pages.nodes : []

  const byHandle = (expectedHandles = []) => {
    const normalizedExpectedHandles = expectedHandles
      .map((handle) => normalizeString(handle).toLowerCase())
      .filter(Boolean)

    if (!normalizedExpectedHandles.length) {
      return null
    }

    return pages.find((page) => normalizedExpectedHandles.includes(normalizeString(page?.handle).toLowerCase())) || null
  }

  return {
    deliveryPage: byHandle([deliveryHandle, 'delivery-and-payment', 'доставка-та-оплата']),
    returnsPage: byHandle([returnsHandle, 'returns-and-exchanges', 'обмін-та-повернення'])
  }
}

export const getHomeProductsByCollection = async ({ handle, first = 8 } = {}) => {
  if (!handle) {
    return []
  }

  const data = await shopifyFetch({
    query: HOME_PRODUCTS_BY_COLLECTION_QUERY,
    variables: {
      handle,
      first
    }
  })

  return mapShopifyProductsConnection(data?.collection?.products?.nodes || [])
}

export const getProductByHandle = async (handle) => {
  if (!handle) {
    return null
  }

  const data = await shopifyFetch({
    query: PRODUCT_BY_HANDLE_QUERY,
    variables: {
      handle
    }
  })
  if (!data?.product) {
    return null
  }

  const pages = await getProductDetailPages()

  return normalizeShopifyProduct(data.product, pages)
}
