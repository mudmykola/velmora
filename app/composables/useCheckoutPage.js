import { computed, reactive } from 'vue'
import { formatProductMoney } from '~/utils/product-card'

const CHECKOUT_STORAGE_KEY = 'solmio-checkout-form-v1'
const CHECKOUT_TAB_STORAGE_KEY = 'solmio-checkout-tab-v1'

const createCheckoutForm = () => ({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  novaBranchCity: '',
  novaBranchCityRef: '',
  novaBranchWarehouse: '',
  novaBranchWarehouseRef: '',
  novaCourierCity: '',
  novaCourierCityRef: '',
  novaCourierAddress: '',
  ukrposhtaCity: '',
  ukrposhtaCityId: '',
  ukrposhtaRegionId: '',
  ukrposhtaDistrictId: '',
  ukrposhtaPostcode: '',
  ukrposhtaOffice: '',
  ukrposhtaOfficeId: '',
  wantsNews: true,
  giftWrap: false,
  giftMessage: '',
  shippingMethod: 'nova-poshta-branch',
  paymentMethod: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: ''
})

const createPersistedCheckoutSnapshot = (form) => ({
  firstName: form.firstName,
  lastName: form.lastName,
  email: form.email,
  phone: form.phone,
  novaBranchCity: form.novaBranchCity,
  novaBranchCityRef: form.novaBranchCityRef,
  novaBranchWarehouse: form.novaBranchWarehouse,
  novaBranchWarehouseRef: form.novaBranchWarehouseRef,
  novaCourierCity: form.novaCourierCity,
  novaCourierCityRef: form.novaCourierCityRef,
  novaCourierAddress: form.novaCourierAddress,
  wantsNews: form.wantsNews,
  giftWrap: form.giftWrap,
  giftMessage: form.giftMessage,
  shippingMethod: form.shippingMethod,
  paymentMethod: form.paymentMethod
})

const applyPersistedCheckoutSnapshot = (form, snapshot) => {
  if (!snapshot || typeof snapshot !== 'object') {
    return
  }

  Object.assign(form, {
    ...createCheckoutForm(),
    ...snapshot,
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  })
}

const formatUaPhone = (value) => {
  let digits = String(value || '').replace(/\D/g, '')

  if (!digits) {
    return '+380'
  }

  if (digits.startsWith('380')) {
    digits = digits.slice(3)
  } else if (digits.startsWith('80')) {
    digits = digits.slice(2)
  } else if (digits.startsWith('0')) {
    digits = digits.slice(1)
  }

  digits = digits.slice(0, 9)

  const groups = []

  if (digits.slice(0, 2)) groups.push(digits.slice(0, 2))
  if (digits.slice(2, 5)) groups.push(digits.slice(2, 5))
  if (digits.slice(5, 7)) groups.push(digits.slice(5, 7))
  if (digits.slice(7, 9)) groups.push(digits.slice(7, 9))

  return `+380${groups.length ? ` ${groups.join(' ')}` : ''}`
}

const getUaPhoneDigits = (value) => {
  const digits = String(value || '').replace(/\D/g, '')

  if (digits.startsWith('380')) {
    return digits.slice(0, 12)
  }

  if (digits.startsWith('80')) {
    return `3${digits}`.slice(0, 12)
  }

  if (digits.startsWith('0')) {
    return `38${digits}`.slice(0, 12)
  }

  return `380${digits}`.slice(0, 12)
}

const formatCardNumber = (value) => {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

const formatCardExpiry = (value) => {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 4)

  if (digits.length <= 2) {
    return digits
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

const formatCardCvc = (value) => String(value || '').replace(/\D/g, '').slice(0, 3)

const resolveText = (value, rt) => {
  if (typeof value === 'string') {
    return value
  }

  if (value === null || value === undefined) {
    return ''
  }

  return rt(value)
}

const createDeliveryLookupState = () => reactive({
  cityQuery: '',
  cityOptions: [],
  cityLoading: false,
  cityError: '',
  selectedCity: null,
  branchQuery: '',
  branchOptions: [],
  branchLoading: false,
  branchError: '',
  selectedBranch: null
})

const createUkrposhtaLookupState = () => reactive({
  cityQuery: '',
  cityOptions: [],
  cityLoading: false,
  cityError: '',
  selectedCity: null,
  officeQuery: '',
  officeOptions: [],
  officeLoading: false,
  officeError: '',
  selectedOffice: null
})

export const useCheckoutPage = ({ t, tm, rt, locale }) => {
  const runtimeConfig = useRuntimeConfig()
  const {
    items,
    hasHydrated,
    itemCount,
    subtotalAmount,
    discountCode,
    appliedDiscount,
    discountError,
    isApplyingDiscount,
    discountAmount,
    totalAmount,
    applyDiscountCode,
    clearDiscountCode,
    clearItems
  } = useCartDrawer()

  const localeCode = computed(() => locale.value === 'uk' ? 'uk-UA' : 'en-US')
  const promoCodeValue = ref(discountCode.value || '')
  const lookupTimers = new Map()
  const lookupRequestVersions = new Map()
  const isClientMounted = ref(false)
  const hasRestoredCheckoutState = ref(false)
  const activeTab = ref('contact')
  const isSubmittingOrder = ref(false)
  const submitError = ref('')
  const submitSuccess = ref(false)

  const delivery = reactive({
    novaBranch: createDeliveryLookupState(),
    novaCourier: reactive({
      cityQuery: '',
      cityOptions: [],
      cityLoading: false,
      cityError: '',
      selectedCity: null
    }),
    ukrposhta: createUkrposhtaLookupState()
  })

  const form = reactive(createCheckoutForm())

  const config = computed(() => {
    const source = tm('pages.checkout') || {}

    return {
      eyebrow: resolveText(source?.eyebrow, rt),
      title: resolveText(source?.title, rt),
      description: resolveText(source?.description, rt),
      header: {
        brandLabel: resolveText(source?.header?.brandLabel, rt),
        trustItems: Array.isArray(source?.header?.trustItems)
          ? source.header.trustItems.map((item) => ({
              icon: resolveText(item?.icon, rt),
              label: resolveText(item?.label, rt)
            })).filter((item) => item.label)
          : []
      },
      empty: {
        eyebrow: resolveText(source?.empty?.eyebrow, rt),
        title: resolveText(source?.empty?.title, rt),
        description: resolveText(source?.empty?.description, rt),
        actionLabel: resolveText(source?.empty?.actionLabel, rt)
      },
      contact: {
        title: resolveText(source?.contact?.title, rt),
        accountHint: resolveText(source?.contact?.accountHint, rt),
        fields: {
          firstName: resolveText(source?.contact?.fields?.firstName, rt),
          lastName: resolveText(source?.contact?.fields?.lastName, rt),
          email: resolveText(source?.contact?.fields?.email, rt),
          phone: resolveText(source?.contact?.fields?.phone, rt)
        },
        marketingLabel: resolveText(source?.contact?.marketingLabel, rt)
      },
      shipping: {
        title: resolveText(source?.shipping?.title, rt),
        addressTitle: resolveText(source?.shipping?.addressTitle, rt),
        fields: {
          city: resolveText(source?.shipping?.fields?.city, rt),
          branch: resolveText(source?.shipping?.fields?.branch, rt)
        },
        lookup: {
          cityPlaceholder: resolveText(source?.shipping?.lookup?.cityPlaceholder, rt),
          branchPlaceholder: resolveText(source?.shipping?.lookup?.branchPlaceholder, rt),
          officePlaceholder: resolveText(source?.shipping?.lookup?.officePlaceholder, rt),
          addressLabel: resolveText(source?.shipping?.lookup?.addressLabel, rt),
          addressPlaceholder: resolveText(source?.shipping?.lookup?.addressPlaceholder, rt),
          addressHelper: resolveText(source?.shipping?.lookup?.addressHelper, rt),
          selectCityFirst: resolveText(source?.shipping?.lookup?.selectCityFirst, rt),
          noCities: resolveText(source?.shipping?.lookup?.noCities, rt),
          noBranches: resolveText(source?.shipping?.lookup?.noBranches, rt),
          noOffices: resolveText(source?.shipping?.lookup?.noOffices, rt),
          novaCityHelper: resolveText(source?.shipping?.lookup?.novaCityHelper, rt),
          novaBranchHelper: resolveText(source?.shipping?.lookup?.novaBranchHelper, rt),
          courierCityHelper: resolveText(source?.shipping?.lookup?.courierCityHelper, rt),
          ukrposhtaCityHelper: resolveText(source?.shipping?.lookup?.ukrposhtaCityHelper, rt),
          ukrposhtaOfficeHelper: resolveText(source?.shipping?.lookup?.ukrposhtaOfficeHelper, rt),
          ukrposhtaOfficeLabel: resolveText(source?.shipping?.lookup?.ukrposhtaOfficeLabel, rt),
          ukrposhtaPostcodeLabel: resolveText(source?.shipping?.lookup?.ukrposhtaPostcodeLabel, rt),
          ukrposhtaPostcodePlaceholder: resolveText(source?.shipping?.lookup?.ukrposhtaPostcodePlaceholder, rt),
          novaInvalidKeyError: resolveText(source?.shipping?.lookup?.novaInvalidKeyError, rt),
          novaNotConfiguredError: resolveText(source?.shipping?.lookup?.novaNotConfiguredError, rt),
          ukrposhtaMissingTokenError: resolveText(source?.shipping?.lookup?.ukrposhtaMissingTokenError, rt),
          genericLookupError: resolveText(source?.shipping?.lookup?.genericLookupError, rt)
        },
        methods: Array.isArray(source?.shipping?.methods)
          ? source.shipping.methods.map((item) => ({
              id: resolveText(item?.id, rt),
              title: resolveText(item?.title, rt),
              meta: resolveText(item?.meta, rt),
              priceLabel: resolveText(item?.priceLabel, rt),
              priceAmount: Number(resolveText(item?.priceAmount, rt)) || 0,
              freeOverThreshold: item?.freeOverThreshold !== false
            })).filter((item) => item.id && item.title && item.id !== 'ukrposhta')
          : []
      },
      giftWrap: {
        title: resolveText(source?.giftWrap?.title, rt),
        description: resolveText(source?.giftWrap?.description, rt),
        messagePlaceholder: resolveText(source?.giftWrap?.messagePlaceholder, rt),
        priceLabel: resolveText(source?.giftWrap?.priceLabel, rt),
        priceAmount: Number(resolveText(source?.giftWrap?.priceAmount, rt)) || 0
      },
      payment: {
        title: resolveText(source?.payment?.title, rt),
        cardFields: {
          number: resolveText(source?.payment?.cardFields?.number, rt),
          expiry: resolveText(source?.payment?.cardFields?.expiry, rt),
          cvc: resolveText(source?.payment?.cardFields?.cvc, rt)
        },
        methods: Array.isArray(source?.payment?.methods)
          ? source.payment.methods.map((item) => ({
              id: resolveText(item?.id, rt),
              title: resolveText(item?.title, rt),
              meta: resolveText(item?.meta, rt)
            })).filter((item) => item.id && item.title)
          : []
      },
      promoCode: {
        title: resolveText(source?.promoCode?.title, rt),
        placeholder: resolveText(source?.promoCode?.placeholder, rt),
        actionLabel: resolveText(source?.promoCode?.actionLabel, rt),
        removeLabel: resolveText(source?.promoCode?.removeLabel, rt)
      },
      flow: {
        contactContinueLabel: resolveText(source?.flow?.contactContinueLabel, rt),
        contactIncompleteLabel: resolveText(source?.flow?.contactIncompleteLabel, rt),
        deliveryContinueLabel: resolveText(source?.flow?.deliveryContinueLabel, rt),
        deliverySummaryTitle: resolveText(source?.flow?.deliverySummaryTitle, rt),
        deliveryIncompleteLabel: resolveText(source?.flow?.deliveryIncompleteLabel, rt),
        paymentSummaryTitle: resolveText(source?.flow?.paymentSummaryTitle, rt),
        paymentIncompleteLabel: resolveText(source?.flow?.paymentIncompleteLabel, rt),
        contactPendingLabel: resolveText(source?.flow?.contactPendingLabel, rt),
        deliveryPendingLabel: resolveText(source?.flow?.deliveryPendingLabel, rt)
      },
      summary: {
        title: resolveText(source?.summary?.title, rt),
        note: resolveText(source?.summary?.note, rt),
        subtotalLabel: resolveText(source?.summary?.subtotalLabel, rt),
        shippingLabel: resolveText(source?.summary?.shippingLabel, rt),
        discountLabel: resolveText(source?.summary?.discountLabel, rt),
        totalLabel: resolveText(source?.summary?.totalLabel, rt),
        shippingCalculatedLabel: resolveText(source?.summary?.shippingCalculatedLabel, rt),
        freeShippingUnlockedLabel: resolveText(source?.summary?.freeShippingUnlockedLabel, rt),
        paymentBrands: Array.isArray(source?.summary?.paymentBrands)
          ? source.summary.paymentBrands.map((item) => ({
              brand: resolveText(item?.brand, rt),
              label: resolveText(item?.label, rt)
            })).filter((item) => item.brand)
          : []
      },
      cta: {
        label: resolveText(source?.cta?.label, rt),
        note: resolveText(source?.cta?.note, rt),
        loadingLabel: resolveText(source?.cta?.loadingLabel, rt),
        successLabel: resolveText(source?.cta?.successLabel, rt),
        successNote: resolveText(source?.cta?.successNote, rt),
        errorLabel: resolveText(source?.cta?.errorLabel, rt)
      }
    }
  })

  const shippingThreshold = computed(() => Number(t('cartDrawer.shipping.threshold')) || 0)

  const selectedShippingMethod = computed(() => {
    return config.value.shipping.methods.find((item) => item.id === form.shippingMethod) || config.value.shipping.methods[0] || null
  })

  watchEffect(() => {
    if (!config.value.shipping.methods.some((item) => item.id === form.shippingMethod)) {
      form.shippingMethod = config.value.shipping.methods[0]?.id || ''
    }
  })

  const selectedPaymentMethod = computed(() => {
    return config.value.payment.methods.find((item) => item.id === form.paymentMethod) || config.value.payment.methods[0] || null
  })

  const contactStepComplete = computed(() => {
    return Boolean(
      form.firstName.trim() &&
      form.lastName.trim() &&
      getUaPhoneDigits(form.phone).length === 12
    )
  })

  const shippingAmount = computed(() => {
    if (!selectedShippingMethod.value) {
      return 0
    }

    if (selectedShippingMethod.value.freeOverThreshold && shippingThreshold.value && subtotalAmount.value >= shippingThreshold.value) {
      return 0
    }

    return selectedShippingMethod.value.priceAmount || 0
  })

  const giftWrapAmount = computed(() => form.giftWrap ? config.value.giftWrap.priceAmount : 0)
  const grandTotalAmount = computed(() => totalAmount.value + shippingAmount.value + giftWrapAmount.value)

  const toMoney = (amount, currencyCode = 'UAH') => {
    return formatProductMoney({
      amount: String(amount),
      currencyCode
    }, localeCode.value)
  }

  const currencyCode = computed(() => {
    return appliedDiscount.value?.currencyCode || items.value[0]?.price?.currencyCode || 'UAH'
  })

  const subtotalPrice = computed(() => toMoney(subtotalAmount.value, currencyCode.value))
  const discountPrice = computed(() => discountAmount.value ? toMoney(discountAmount.value, currencyCode.value) : '')
  const shippingPrice = computed(() => shippingAmount.value ? toMoney(shippingAmount.value, currencyCode.value) : config.value.summary.freeShippingUnlockedLabel || config.value.summary.shippingCalculatedLabel)
  const grandTotalPrice = computed(() => toMoney(grandTotalAmount.value, currencyCode.value))
  const giftWrapPrice = computed(() => toMoney(giftWrapAmount.value, currencyCode.value))

  const shippingProgress = computed(() => {
    if (!shippingThreshold.value) {
      return 0
    }

    return Math.min(Math.round((subtotalAmount.value / shippingThreshold.value) * 100), 100)
  })

  const shippingSummary = computed(() => {
    if (!itemCount.value || !shippingThreshold.value) {
      return ''
    }

    if (subtotalAmount.value >= shippingThreshold.value) {
      return t('cartDrawer.shipping.unlockedLabel')
    }

    return t('cartDrawer.shipping.remainingTemplate', {
      amount: toMoney(Math.max(shippingThreshold.value - subtotalAmount.value, 0), currencyCode.value)
    })
  })

  const summaryItems = computed(() => {
    return items.value.map((item) => ({
      ...item,
      formattedPrice: formatProductMoney(item.price, localeCode.value),
      formattedLinePrice: toMoney(Number(item.price?.amount || 0) * Number(item.quantity || 1), item.price?.currencyCode || currencyCode.value)
    }))
  })

  const resetLookupTimer = (key) => {
    if (lookupTimers.has(key)) {
      clearTimeout(lookupTimers.get(key))
      lookupTimers.delete(key)
    }
  }

  const scheduleLookup = (key, callback) => {
    resetLookupTimer(key)
    lookupTimers.set(key, setTimeout(callback, 260))
  }

  const createLookupVersion = (key) => {
    const nextVersion = (lookupRequestVersions.get(key) || 0) + 1
    lookupRequestVersions.set(key, nextVersion)
    return nextVersion
  }

  const isLookupVersionCurrent = (key, version) => {
    return lookupRequestVersions.get(key) === version
  }

  const normalizeDeliveryError = (message, service) => {
    const normalizedMessage = String(message || '').trim()

    if (!normalizedMessage) {
      return ''
    }

    if (service === 'nova') {
      if (normalizedMessage.toLowerCase().includes('api key incorrect')) {
        return config.value.shipping.lookup.novaInvalidKeyError
      }

      if (normalizedMessage.toLowerCase().includes('not configured')) {
        return config.value.shipping.lookup.novaNotConfiguredError
      }
    }

    if (service === 'ukrposhta' && normalizedMessage.toLowerCase().includes('missing credentials')) {
      return config.value.shipping.lookup.ukrposhtaMissingTokenError
    }

    return config.value.shipping.lookup.genericLookupError
  }

  const requestDeliveryOptions = async ({ path, params = {}, service }) => {
    try {
      const response = await $fetch(path, { query: params })
      return {
        options: Array.isArray(response?.options) ? response.options : [],
        error: normalizeDeliveryError(response?.error, service)
      }
    } catch {
      return {
        options: [],
        error: normalizeDeliveryError('', service)
      }
    }
  }

  const clearNovaBranchWarehouseSelection = () => {
    delivery.novaBranch.branchQuery = ''
    delivery.novaBranch.branchOptions = []
    delivery.novaBranch.branchError = ''
    delivery.novaBranch.selectedBranch = null
    form.novaBranchWarehouse = ''
    form.novaBranchWarehouseRef = ''
  }

  const clearUkrposhtaOfficeSelection = () => {
    delivery.ukrposhta.officeQuery = ''
    delivery.ukrposhta.officeOptions = []
    delivery.ukrposhta.officeError = ''
    delivery.ukrposhta.selectedOffice = null
    form.ukrposhtaOffice = ''
    form.ukrposhtaOfficeId = ''
  }

  const searchNovaBranchCities = (value) => {
    const query = String(value ?? delivery.novaBranch.cityQuery).trim()
    delivery.novaBranch.cityQuery = value ?? delivery.novaBranch.cityQuery

    if (query !== form.novaBranchCity) {
      delivery.novaBranch.selectedCity = null
      delivery.novaBranch.cityError = ''
      form.novaBranchCity = ''
      form.novaBranchCityRef = ''
      clearNovaBranchWarehouseSelection()
    }

    if (query.length < 2) {
      delivery.novaBranch.cityLoading = false
      delivery.novaBranch.cityOptions = []
      delivery.novaBranch.cityError = ''
      return
    }

    scheduleLookup('nova-branch-cities', async () => {
      const requestVersion = createLookupVersion('nova-branch-cities')
      delivery.novaBranch.cityLoading = true
      const response = await requestDeliveryOptions({
        path: '/api/delivery/nova-poshta/cities',
        params: { query },
        service: 'nova'
      })

      if (!isLookupVersionCurrent('nova-branch-cities', requestVersion)) {
        return
      }

      delivery.novaBranch.cityOptions = response.options
      delivery.novaBranch.cityError = response.error
      delivery.novaBranch.cityLoading = false
    })
  }

  const selectNovaBranchCity = (option) => {
    delivery.novaBranch.selectedCity = option
    delivery.novaBranch.cityQuery = option.label
    delivery.novaBranch.cityOptions = []
    delivery.novaBranch.cityError = ''
    form.novaBranchCity = option.label
    form.novaBranchCityRef = option.ref
    clearNovaBranchWarehouseSelection()
  }

  const searchNovaBranchWarehouses = (value) => {
    const query = String(value ?? delivery.novaBranch.branchQuery).trim()
    delivery.novaBranch.branchQuery = value ?? delivery.novaBranch.branchQuery

    if (query !== form.novaBranchWarehouse) {
      delivery.novaBranch.selectedBranch = null
      delivery.novaBranch.branchError = ''
      form.novaBranchWarehouse = ''
      form.novaBranchWarehouseRef = ''
    }

    if (!delivery.novaBranch.selectedCity) {
      delivery.novaBranch.branchOptions = []
      delivery.novaBranch.branchLoading = false
      delivery.novaBranch.branchError = ''
      return
    }

    scheduleLookup('nova-branch-warehouses', async () => {
      const requestVersion = createLookupVersion('nova-branch-warehouses')
      delivery.novaBranch.branchLoading = true
      const response = await requestDeliveryOptions({
        path: '/api/delivery/nova-poshta/warehouses',
        params: {
          cityRef: delivery.novaBranch.selectedCity.ref,
          cityName: delivery.novaBranch.selectedCity.label,
          query
        },
        service: 'nova'
      })

      if (!isLookupVersionCurrent('nova-branch-warehouses', requestVersion)) {
        return
      }

      delivery.novaBranch.branchOptions = response.options
      delivery.novaBranch.branchError = response.error
      delivery.novaBranch.branchLoading = false
    })
  }

  const selectNovaBranchWarehouse = (option) => {
    delivery.novaBranch.selectedBranch = option
    delivery.novaBranch.branchQuery = option.label
    delivery.novaBranch.branchOptions = []
    delivery.novaBranch.branchError = ''
    form.novaBranchWarehouse = option.label
    form.novaBranchWarehouseRef = option.ref
  }

  const searchNovaCourierCities = (value) => {
    const query = String(value ?? delivery.novaCourier.cityQuery).trim()
    delivery.novaCourier.cityQuery = value ?? delivery.novaCourier.cityQuery

    if (query !== form.novaCourierCity) {
      delivery.novaCourier.selectedCity = null
      delivery.novaCourier.cityError = ''
      form.novaCourierCity = ''
      form.novaCourierCityRef = ''
    }

    if (query.length < 2) {
      delivery.novaCourier.cityLoading = false
      delivery.novaCourier.cityOptions = []
      delivery.novaCourier.cityError = ''
      return
    }

    scheduleLookup('nova-courier-cities', async () => {
      const requestVersion = createLookupVersion('nova-courier-cities')
      delivery.novaCourier.cityLoading = true
      const response = await requestDeliveryOptions({
        path: '/api/delivery/nova-poshta/cities',
        params: { query },
        service: 'nova'
      })

      if (!isLookupVersionCurrent('nova-courier-cities', requestVersion)) {
        return
      }

      delivery.novaCourier.cityOptions = response.options
      delivery.novaCourier.cityError = response.error
      delivery.novaCourier.cityLoading = false
    })
  }

  const selectNovaCourierCity = (option) => {
    delivery.novaCourier.selectedCity = option
    delivery.novaCourier.cityQuery = option.label
    delivery.novaCourier.cityOptions = []
    delivery.novaCourier.cityError = ''
    form.novaCourierCity = option.label
    form.novaCourierCityRef = option.ref
  }

  const searchUkrposhtaCities = (value) => {
    const query = String(value ?? delivery.ukrposhta.cityQuery).trim()
    delivery.ukrposhta.cityQuery = value ?? delivery.ukrposhta.cityQuery

    if (query !== form.ukrposhtaCity) {
      delivery.ukrposhta.selectedCity = null
      delivery.ukrposhta.cityError = ''
      form.ukrposhtaCity = ''
      form.ukrposhtaCityId = ''
      form.ukrposhtaRegionId = ''
      form.ukrposhtaDistrictId = ''
      clearUkrposhtaOfficeSelection()
    }

    if (query.length < 2) {
      delivery.ukrposhta.cityLoading = false
      delivery.ukrposhta.cityOptions = []
      delivery.ukrposhta.cityError = ''
      return
    }

    scheduleLookup('ukrposhta-cities', async () => {
      delivery.ukrposhta.cityLoading = true
      const response = await requestDeliveryOptions({
        path: '/api/delivery/ukrposhta/cities',
        params: { query },
        service: 'ukrposhta'
      })
      delivery.ukrposhta.cityOptions = response.options
      delivery.ukrposhta.cityError = response.error
      delivery.ukrposhta.cityLoading = false
    })
  }

  const selectUkrposhtaCity = (option) => {
    delivery.ukrposhta.selectedCity = option
    delivery.ukrposhta.cityQuery = option.label
    delivery.ukrposhta.cityOptions = []
    delivery.ukrposhta.cityError = ''
    form.ukrposhtaCity = option.label
    form.ukrposhtaCityId = option.cityId
    form.ukrposhtaRegionId = option.regionId
    form.ukrposhtaDistrictId = option.districtId
    clearUkrposhtaOfficeSelection()
  }

  const searchUkrposhtaOffices = (value) => {
    const query = String(value ?? delivery.ukrposhta.officeQuery).trim()
    delivery.ukrposhta.officeQuery = value ?? delivery.ukrposhta.officeQuery

    if (query !== form.ukrposhtaOffice) {
      delivery.ukrposhta.selectedOffice = null
      delivery.ukrposhta.officeError = ''
      form.ukrposhtaOffice = ''
      form.ukrposhtaOfficeId = ''
    }

    if (!delivery.ukrposhta.selectedCity && String(form.ukrposhtaPostcode || '').trim().length < 5) {
      delivery.ukrposhta.officeOptions = []
      delivery.ukrposhta.officeLoading = false
      delivery.ukrposhta.officeError = ''
      return
    }

    scheduleLookup('ukrposhta-offices', async () => {
      delivery.ukrposhta.officeLoading = true
      const response = await requestDeliveryOptions({
        path: '/api/delivery/ukrposhta/offices',
        params: {
          cityId: delivery.ukrposhta.selectedCity?.cityId || '',
          regionId: delivery.ukrposhta.selectedCity?.regionId || '',
          districtId: delivery.ukrposhta.selectedCity?.districtId || '',
          postcode: form.ukrposhtaPostcode,
          query
        },
        service: 'ukrposhta'
      })
      delivery.ukrposhta.officeOptions = response.options
      delivery.ukrposhta.officeError = response.error
      delivery.ukrposhta.officeLoading = false
    })
  }

  const setUkrposhtaPostcode = (value) => {
    const normalized = String(value || '').replace(/[^\d]/g, '').slice(0, 5)

    if (normalized !== form.ukrposhtaPostcode) {
      form.ukrposhtaPostcode = normalized
      clearUkrposhtaOfficeSelection()
    }

    if (normalized.length >= 5) {
      searchUkrposhtaOffices(delivery.ukrposhta.officeQuery)
    }
  }

  const selectUkrposhtaOffice = (option) => {
    delivery.ukrposhta.selectedOffice = option
    delivery.ukrposhta.officeQuery = option.label
    delivery.ukrposhta.officeOptions = []
    delivery.ukrposhta.officeError = ''
    form.ukrposhtaOffice = option.label
    form.ukrposhtaOfficeId = option.id
  }

  delivery.searchNovaBranchCities = searchNovaBranchCities
  delivery.selectNovaBranchCity = selectNovaBranchCity
  delivery.searchNovaBranchWarehouses = searchNovaBranchWarehouses
  delivery.selectNovaBranchWarehouse = selectNovaBranchWarehouse
  delivery.searchNovaCourierCities = searchNovaCourierCities
  delivery.selectNovaCourierCity = selectNovaCourierCity
  delivery.searchUkrposhtaCities = searchUkrposhtaCities
  delivery.selectUkrposhtaCity = selectUkrposhtaCity
  delivery.searchUkrposhtaOffices = searchUkrposhtaOffices
  delivery.selectUkrposhtaOffice = selectUkrposhtaOffice
  delivery.setUkrposhtaPostcode = setUkrposhtaPostcode

  const summaryRows = computed(() => {
    const rows = [
      {
        id: 'subtotal',
        label: config.value.summary.subtotalLabel,
        value: subtotalPrice.value
      }
    ]

    if (giftWrapAmount.value) {
      rows.push({
        id: 'gift-wrap',
        label: config.value.giftWrap.title,
        value: giftWrapPrice.value
      })
    }

    if (discountPrice.value) {
      rows.push({
        id: 'discount',
        label: config.value.summary.discountLabel,
        value: `− ${discountPrice.value}`
      })
    }

    rows.push({
      id: 'shipping',
      label: config.value.summary.shippingLabel,
      value: shippingPrice.value
    })

    rows.push({
      id: 'total',
      label: config.value.summary.totalLabel,
      value: grandTotalPrice.value,
      emphasized: true
    })

    return rows
  })

  const hasDeliverySelection = computed(() => {
    switch (form.shippingMethod) {
      case 'nova-poshta-branch':
        return Boolean(form.novaBranchCityRef && form.novaBranchWarehouseRef)
      case 'nova-poshta-courier':
        return Boolean(form.novaCourierCityRef && form.novaCourierAddress.trim())
      case 'ukrposhta':
        return Boolean((form.ukrposhtaCityId || form.ukrposhtaPostcode) && form.ukrposhtaOfficeId)
      default:
        return false
    }
  })

  const deliveryStepComplete = computed(() => hasDeliverySelection.value)

  const paymentStepComplete = computed(() => {
    if (selectedPaymentMethod.value?.id === 'cod') {
      return true
    }

    if (selectedPaymentMethod.value?.id === 'card') {
      const cardDigits = String(form.cardNumber || '').replace(/\D/g, '')
      const cvcDigits = String(form.cardCvc || '').replace(/\D/g, '')
      const expiry = String(form.cardExpiry || '')

      return Boolean(
        cardDigits.length === 16 &&
        /^\d{2}\/\d{2}$/.test(expiry) &&
        cvcDigits.length === 3
      )
    }

    return Boolean(selectedPaymentMethod.value)
  })

  const contactSummary = computed(() => {
    const bits = [
      [form.firstName, form.lastName].filter(Boolean).join(' ').trim(),
      form.phone.trim(),
      form.email.trim()
    ].filter(Boolean)

    return bits.join(' · ')
  })

  const deliverySummary = computed(() => {
    switch (form.shippingMethod) {
      case 'nova-poshta-branch':
        return [selectedShippingMethod.value?.title, form.novaBranchCity, form.novaBranchWarehouse].filter(Boolean).join(' · ')
      case 'nova-poshta-courier':
        return [selectedShippingMethod.value?.title, form.novaCourierCity, form.novaCourierAddress].filter(Boolean).join(' · ')
      case 'ukrposhta':
        return [selectedShippingMethod.value?.title, form.ukrposhtaCity || form.ukrposhtaPostcode, form.ukrposhtaOffice].filter(Boolean).join(' · ')
      default:
        return ''
    }
  })

  const paymentSummary = computed(() => {
    if (selectedPaymentMethod.value?.id === 'card') {
      return selectedPaymentMethod.value?.title || ''
    }

    return selectedPaymentMethod.value?.title || ''
  })

  const canSubmit = computed(() => {
    return Boolean(itemCount.value && contactStepComplete.value && deliveryStepComplete.value && paymentStepComplete.value)
  })

  const isTabUnlocked = (tabId) => {
    if (tabId === 'contact') {
      return true
    }

    if (tabId === 'delivery') {
      return contactStepComplete.value
    }

    if (tabId === 'payment') {
      return contactStepComplete.value && deliveryStepComplete.value
    }

    return false
  }

  const setActiveTab = (tabId) => {
    if (isTabUnlocked(tabId)) {
      activeTab.value = tabId
    }
  }

  const continueToDelivery = () => {
    if (contactStepComplete.value) {
      activeTab.value = 'delivery'
    }
  }

  const continueToPayment = () => {
    if (deliveryStepComplete.value) {
      activeTab.value = 'payment'
    }
  }

  const resetCheckoutPersistence = () => {
    if (typeof localStorage === 'undefined') {
      return
    }

    localStorage.removeItem(CHECKOUT_STORAGE_KEY)
    localStorage.removeItem(CHECKOUT_TAB_STORAGE_KEY)
  }

  const restoreDeliverySelectionsFromForm = () => {
    if (form.novaBranchCityRef && form.novaBranchCity) {
      delivery.novaBranch.selectedCity = {
        id: form.novaBranchCityRef,
        ref: form.novaBranchCityRef,
        label: form.novaBranchCity
      }
      delivery.novaBranch.cityQuery = form.novaBranchCity
    }

    if (form.novaBranchWarehouseRef && form.novaBranchWarehouse) {
      delivery.novaBranch.selectedBranch = {
        id: form.novaBranchWarehouseRef,
        ref: form.novaBranchWarehouseRef,
        label: form.novaBranchWarehouse
      }
      delivery.novaBranch.branchQuery = form.novaBranchWarehouse
    }

    if (form.novaCourierCityRef && form.novaCourierCity) {
      delivery.novaCourier.selectedCity = {
        id: form.novaCourierCityRef,
        ref: form.novaCourierCityRef,
        label: form.novaCourierCity
      }
      delivery.novaCourier.cityQuery = form.novaCourierCity
    }
  }

  const seoTitle = computed(() => `${config.value.title} · ${runtimeConfig.public.siteName}`)
  const seoDescription = computed(() => config.value.description)

  useSeoMeta({
    title: () => seoTitle.value,
    description: () => seoDescription.value,
    ogTitle: () => seoTitle.value,
    ogDescription: () => seoDescription.value
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: `${runtimeConfig.public.siteUrl}/checkout`
      }
    ]
  })

  const applyPromoCode = async () => {
    await applyDiscountCode(promoCodeValue.value)
  }

  const removePromoCode = () => {
    promoCodeValue.value = ''
    clearDiscountCode()
  }

  const submitCheckout = async () => {
    if (!canSubmit.value || isSubmittingOrder.value) {
      return { success: false }
    }

    isSubmittingOrder.value = true
    submitError.value = ''
    submitSuccess.value = false

    const payload = {
      customer: {
        fullName: [form.firstName, form.lastName].filter(Boolean).join(' ').trim(),
        phone: form.phone.trim(),
        email: form.email.trim()
      },
      delivery: {
        method: selectedShippingMethod.value?.title || '',
        city: form.shippingMethod === 'nova-poshta-courier' ? form.novaCourierCity : form.novaBranchCity,
        destination: form.shippingMethod === 'nova-poshta-courier' ? form.novaCourierAddress : form.novaBranchWarehouse,
        giftWrap: form.giftWrap,
        giftMessage: form.giftMessage.trim()
      },
      payment: {
        method: selectedPaymentMethod.value?.title || '',
        details: ''
      },
      summary: {
        subtotal: subtotalPrice.value,
        shipping: shippingPrice.value,
        discount: discountPrice.value ? `− ${discountPrice.value}` : '',
        total: grandTotalPrice.value
      },
      items: summaryItems.value.map((item) => ({
        title: item.title,
        quantity: String(item.quantity),
        meta: item.meta || '',
        lineTotal: item.formattedLinePrice
      })),
      promoCode: appliedDiscount.value?.code || ''
    }

    try {
      await $fetch('/api/checkout/submit', {
        method: 'POST',
        body: payload
      })

      submitSuccess.value = true
      clearItems()
      Object.assign(form, createCheckoutForm())
      activeTab.value = 'contact'
      resetCheckoutPersistence()
      await navigateTo('/checkout/thank-you')
      return { success: true }
    } catch (error) {
      submitError.value = error?.statusMessage || config.value.cta.errorLabel
      return { success: false }
    } finally {
      isSubmittingOrder.value = false
    }
  }

  watch(discountCode, (value) => {
    promoCodeValue.value = value || ''
  }, { immediate: true })

  onMounted(() => {
    isClientMounted.value = true

    try {
      const storedFormValue = localStorage.getItem(CHECKOUT_STORAGE_KEY)
      const storedTabValue = localStorage.getItem(CHECKOUT_TAB_STORAGE_KEY)

      if (storedFormValue) {
        applyPersistedCheckoutSnapshot(form, JSON.parse(storedFormValue))
      }

      restoreDeliverySelectionsFromForm()

      if (storedTabValue) {
        activeTab.value = storedTabValue
      }

      if (!isTabUnlocked(activeTab.value)) {
        activeTab.value = contactStepComplete.value
          ? deliveryStepComplete.value ? 'payment' : 'delivery'
          : 'contact'
      }
    } catch {
      activeTab.value = 'contact'
    } finally {
      hasRestoredCheckoutState.value = true
    }
  })

  watch(() => form.phone, (value) => {
    const normalized = formatUaPhone(value)

    if (normalized !== value) {
      form.phone = normalized
    }
  })

  watch(() => form.cardNumber, (value) => {
    const normalized = formatCardNumber(value)

    if (normalized !== value) {
      form.cardNumber = normalized
    }
  })

  watch(() => form.cardExpiry, (value) => {
    const normalized = formatCardExpiry(value)

    if (normalized !== value) {
      form.cardExpiry = normalized
    }
  })

  watch(() => form.cardCvc, (value) => {
    const normalized = formatCardCvc(value)

    if (normalized !== value) {
      form.cardCvc = normalized
    }
  })

  watch(form, () => {
    if (!isClientMounted.value || !hasRestoredCheckoutState.value) {
      return
    }

    localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(createPersistedCheckoutSnapshot(form)))
  }, { deep: true })

  watch(activeTab, (value) => {
    if (!isClientMounted.value || !hasRestoredCheckoutState.value) {
      return
    }

    localStorage.setItem(CHECKOUT_TAB_STORAGE_KEY, value)
  })

  const isHydrated = computed(() => {
    return Boolean(isClientMounted.value && hasHydrated.value)
  })

  return {
    items,
    isHydrated,
    itemCount,
    subtotalAmount,
    discountCode,
    appliedDiscount,
    discountError,
    isApplyingDiscount,
    promoCodeValue,
    form,
    delivery,
    activeTab,
    config,
    summaryItems,
    summaryRows,
    shippingProgress,
    shippingSummary,
    selectedShippingMethod,
    selectedPaymentMethod,
    contactStepComplete,
    deliveryStepComplete,
    paymentStepComplete,
    contactSummary,
    deliverySummary,
    paymentSummary,
    subtotalPrice,
    grandTotalPrice,
    canSubmit,
    isSubmittingOrder,
    submitError,
    submitSuccess,
    setActiveTab,
    continueToDelivery,
    continueToPayment,
    applyPromoCode,
    removePromoCode,
    submitCheckout,
    searchNovaBranchCities,
    selectNovaBranchCity,
    searchNovaBranchWarehouses,
    selectNovaBranchWarehouse,
    searchNovaCourierCities,
    selectNovaCourierCity,
    searchUkrposhtaCities,
    selectUkrposhtaCity,
    searchUkrposhtaOffices,
    selectUkrposhtaOffice,
    setUkrposhtaPostcode
  }
}
