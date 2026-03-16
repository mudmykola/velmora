export const buildFallbackHomePageContent = ({ tm, rt }) => {
  const readMessage = (key, fallback = null) => {
    try {
      return tm(key)
    } catch {
      return fallback
    }
  }

  const readString = (value) => {
    if (typeof value === 'string') {
      return value
    }

    if (value == null) {
      return ''
    }

    try {
      const resolved = rt(value)
      return typeof resolved === 'string' ? resolved : ''
    } catch {
      return ''
    }
  }

  const mapTextItems = (items = []) => {
    return (items || []).map((item) => ({
      title: readString(item.title),
      description: readString(item.description),
      cta: readString(item.cta),
      href: readString(item.href),
      icon: readString(item.icon),
      label: readString(item.label),
      value: readString(item.value),
      note: readString(item.note),
      meta: readString(item.meta),
      tone: readString(item.tone),
      kicker: readString(item.kicker),
      badge: readString(item.badge),
      rating: readString(item.rating),
      initials: readString(item.initials),
      name: readString(item.name),
      location: readString(item.location),
      text: readString(item.text),
      handle: readString(item.handle),
      collectionHandle: readString(item.collectionHandle),
      symbol: readString(item.symbol),
      primaryCta: readString(item.primaryCta),
      primaryHref: readString(item.primaryHref),
      button: readString(item.button),
      mediaColor: readString(item.mediaColor),
      collectionMeta: readString(item.collectionMeta),
      imageSrc: readString(item.imageSrc),
      imageAlt: readString(item.imageAlt)
    }))
  }

  const announcementSource = readMessage('home.announcement', {}) || {}
  const heroSource = readMessage('home.hero', {}) || {}
  const socialProofSource = readMessage('home.socialProof', {}) || {}
  const uspSource = readMessage('home.usp', {}) || {}
  const categoryRailSource = readMessage('home.categoryRail', {}) || {}
  const categoryRailsSource = readMessage('home.categoryRails', null)
  const featuredProductSectionsSource = readMessage('home.featuredProductSections', []) || []
  const giftCtaSource = readMessage('home.giftCta', {}) || {}
  const brandStorySource = readMessage('home.brandStory', {}) || {}
  const shippingProgressSource = readMessage('home.shippingProgress', {}) || {}
  const reviewsSource = readMessage('home.reviews', {}) || {}
  const ugcSource = readMessage('home.ugc', {}) || {}
  const valuesSource = readMessage('home.values', {}) || {}
  const newsletterSource = readMessage('home.newsletter', {}) || {}

  const featuredProductSections = (featuredProductSectionsSource || []).map((item, index) => ({
    id: readString(item.id) || `featured-section-${index + 1}`,
    eyebrow: readString(item.eyebrow),
    title: readString(item.title),
    description: readString(item.description),
    primaryCta: readString(item.primaryCta),
    collectionHandle: readString(item.collectionHandle)
  }))

  const normalizedCategoryRails = (Array.isArray(categoryRailsSource) ? categoryRailsSource : [categoryRailSource])
    .filter(Boolean)
    .map((section, index) => ({
      id: readString(section.id) || `category-rail-${index + 1}`,
      eyebrow: readString(section.eyebrow),
      title: readString(section.title),
      description: readString(section.description),
      summary: readString(section.summary),
      note: readString(section.note),
      primaryCta: readString(section.primaryCta),
      primaryHref: readString(section.primaryHref),
      cardKicker: readString(section.cardKicker),
      items: (section.items || []).map((item) => ({
        title: readString(item.title),
        description: readString(item.description),
        href: readString(item.href),
        tone: readString(item.tone),
        icon: readString(item.icon),
        kicker: readString(item.kicker),
        note: readString(item.note),
        cta: readString(item.cta),
        handleLabel: readString(item.handleLabel),
        collectionHandle: readString(item.collectionHandle),
        collectionMeta: readString(item.collectionMeta)
      }))
    }))

  return {
    announcement: {
      eyebrow: readString(announcementSource.eyebrow),
      title: readString(announcementSource.title),
      description: readString(announcementSource.description),
      primaryCta: readString(announcementSource.primaryCta),
      primaryHref: readString(announcementSource.primaryHref),
      items: mapTextItems(announcementSource.items)
    },
    hero: {
      eyebrow: readString(heroSource.eyebrow),
      title: readString(heroSource.title),
      description: readString(heroSource.description),
      primaryCta: readString(heroSource.primaryCta),
      secondaryCta: readString(heroSource.secondaryCta),
      stats: mapTextItems(heroSource.stats)
    },
    socialProof: {
      eyebrow: readString(socialProofSource.eyebrow),
      title: readString(socialProofSource.title),
      items: mapTextItems(socialProofSource.items)
    },
    usp: {
      eyebrow: readString(uspSource.eyebrow),
      title: readString(uspSource.title),
      description: readString(uspSource.description),
      items: mapTextItems(uspSource.items)
    },
    categoryRail: normalizedCategoryRails[0] || null,
    categoryRails: normalizedCategoryRails,
    featuredProducts: featuredProductSections[0] || null,
    featuredProductSections,
    giftCta: {
      eyebrow: readString(giftCtaSource.eyebrow),
      title: readString(giftCtaSource.title),
      description: readString(giftCtaSource.description),
      cta: readString(giftCtaSource.cta),
      href: readString(giftCtaSource.href),
      icon: readString(giftCtaSource.icon),
      imageSrc: readString(giftCtaSource.imageSrc),
      imageAlt: readString(giftCtaSource.imageAlt)
    },
    brandStory: {
      eyebrow: readString(brandStorySource.eyebrow),
      title: readString(brandStorySource.title),
      description: readString(brandStorySource.description),
      cta: readString(brandStorySource.cta),
      href: readString(brandStorySource.href),
      imageSrc: readString(brandStorySource.imageSrc),
      imageAlt: readString(brandStorySource.imageAlt)
    },
    shippingProgress: {
      note: readString(shippingProgressSource.note),
      label: readString(shippingProgressSource.label),
      emptyLabel: readString(shippingProgressSource.emptyLabel),
      actionLabel: readString(shippingProgressSource.actionLabel)
    },
    reviews: {
      eyebrow: readString(reviewsSource.eyebrow),
      title: readString(reviewsSource.title),
      description: readString(reviewsSource.description),
      ratingValue: readString(reviewsSource.ratingValue),
      ratingStars: readString(reviewsSource.ratingStars),
      ratingLabel: readString(reviewsSource.ratingLabel),
      ratingNote: readString(reviewsSource.ratingNote),
      viewAllLabel: readString(reviewsSource.viewAllLabel),
      modalTitle: readString(reviewsSource.modalTitle),
      items: mapTextItems(reviewsSource.items)
    },
    ugc: {
      eyebrow: readString(ugcSource.eyebrow),
      title: readString(ugcSource.title),
      description: readString(ugcSource.description),
      handle: readString(ugcSource.handle),
      href: readString(ugcSource.href),
      ctaLabel: readString(ugcSource.ctaLabel),
      note: readString(ugcSource.note),
      items: mapTextItems(ugcSource.items)
    },
    values: {
      eyebrow: readString(valuesSource.eyebrow),
      title: readString(valuesSource.title),
      description: readString(valuesSource.description),
      items: mapTextItems(valuesSource.items)
    },
    newsletter: {
      eyebrow: readString(newsletterSource.eyebrow),
      title: readString(newsletterSource.title),
      description: readString(newsletterSource.description),
      placeholder: readString(newsletterSource.placeholder),
      buttonLabel: readString(newsletterSource.buttonLabel),
      note: readString(newsletterSource.note),
      items: mapTextItems(newsletterSource.items)
    }
  }
}
