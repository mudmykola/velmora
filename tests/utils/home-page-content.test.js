import { describe, expect, it } from 'vitest'

import { buildFallbackHomePageContent } from '../../app/utils/home-page-content.js'

describe('home page content helpers', () => {
  it('builds fallback homepage content with a reusable featured-products sections array', () => {
    const dictionary = {
      'home.announcement': {
        eyebrow: 'Announcement eyebrow',
        title: 'Announcement title',
        description: 'Announcement description',
        primaryCta: 'Shop announcement',
        primaryHref: '/collection/women',
        items: [
          { icon: 'ph:truck', label: 'Item 1' },
          { icon: 'ph:leaf', label: 'Item 2' }
        ]
      },
      'home.hero': {
        eyebrow: 'Hero eyebrow',
        title: 'Hero title',
        description: 'Hero description',
        primaryCta: 'Shop',
        secondaryCta: 'Learn more',
        stats: [{ label: 'Softness', value: '100%' }]
      },
      'home.socialProof': {
        eyebrow: 'Social eyebrow',
        title: 'Social title',
        items: [{ icon: 'ph:star', value: '4.9/5', label: 'Average rating' }]
      },
      'home.usp': {
        eyebrow: 'USP eyebrow',
        title: 'USP title',
        description: 'USP description',
        items: [{ icon: 'ph:leaf', title: 'Natural fabrics', description: 'Premium materials' }]
      },
      'home.categoryRails': [
        {
          id: 'category-a',
          eyebrow: 'Category eyebrow',
          title: 'Category title',
          description: 'Category description',
          primaryCta: 'Shop edits',
          primaryHref: '/collection/women',
          cardKicker: 'Solmio Edit',
          items: [
            {
              title: 'Bedroom',
              description: 'Soft layers',
              href: '/collection/women',
              tone: 'sand',
              icon: 'ph:bed',
              kicker: 'Bedroom',
              note: '4 edits',
              cta: 'Open collection',
              handleLabel: 'women',
              collectionHandle: 'women'
            }
          ]
        }
      ],
      'home.promoTiles': {
        eyebrow: 'Promo eyebrow',
        title: 'Promo title',
        description: 'Promo description',
        items: [
          {
            eyebrow: 'Edit',
            title: 'Seasonal edit',
            description: 'Editorial promo',
            cta: 'Discover',
            href: '/collection/women',
            tone: 'accent'
          }
        ]
      },
      'home.collections': {
        eyebrow: 'Collections eyebrow',
        title: 'Collections title',
        description: 'Collections description',
        items: [
          {
            badge: '01',
            title: 'Bedding',
            description: 'Bedroom essentials',
            tone: 'sand'
          }
        ]
      },
      'home.featuredProductSections': [
        {
          id: 'featured-a',
          eyebrow: 'Featured eyebrow',
          title: 'Featured title',
          description: 'Featured description',
          primaryCta: 'All collections',
          collectionHandle: 'women'
        }
      ],
      'home.giftCta': {
        eyebrow: 'Gift eyebrow',
        title: 'Gift title',
        description: 'Gift description',
        cta: 'Open gifts',
        href: '/collection/women',
        icon: 'ph:gift',
        imageSrc: '/images/gift-cta.webp',
        imageAlt: 'Gift image'
      },
      'home.brandStory': {
        eyebrow: 'Story eyebrow',
        title: 'Story title',
        description: 'Story description',
        cta: 'Read story',
        href: '/about',
        imageSrc: '/images/brand-story.webp',
        imageAlt: 'Brand story image'
      },
      'home.shippingProgress': {
        label: 'Shipping',
        emptyLabel: 'Track your progress to free shipping',
        actionLabel: 'Open cart',
        note: 'Free shipping note'
      },
      'home.reviews': {
        eyebrow: 'Reviews eyebrow',
        title: 'Reviews title',
        description: 'Reviews description',
        ratingValue: '4.9',
        ratingStars: '★★★★★',
        ratingLabel: 'Verified customer reviews',
        ratingNote: 'Solmio bedding and towel reviews',
        viewAllLabel: 'View all reviews',
        modalTitle: 'All customer reviews',
        items: [
          {
            initials: 'AB',
            name: 'Anna',
            location: 'Kyiv',
            rating: '★★★★★',
            text: 'Review text',
            note: 'Verified order'
          }
        ]
      },
      'home.ugc': {
        eyebrow: 'UGC eyebrow',
        title: 'UGC title',
        description: 'UGC description',
        handle: 'solmio',
        href: 'https://instagram.com/solmio',
        ctaLabel: 'Follow Solmio',
        note: 'Tag us',
        items: [
          {
            label: 'UGC',
            tone: 'linear-gradient(180deg,#c97a63,#5f6b57)',
            href: 'https://instagram.com/p/test-post',
            imageSrc: '/images/ugc-01.webp',
            imageAlt: 'UGC image'
          }
        ]
      },
      'home.values': {
        eyebrow: 'Values eyebrow',
        title: 'Values title',
        description: 'Values description',
        items: [
          {
            symbol: 'V',
            title: 'Warmth',
            description: 'Everyday comfort'
          }
        ]
      },
      'home.newsletter': {
        eyebrow: 'Newsletter eyebrow',
        title: 'Newsletter title',
        description: 'Newsletter description',
        placeholder: 'Email',
        buttonLabel: 'Subscribe',
        items: [
          { icon: 'ph:tag', title: 'Private offers' },
          { icon: 'ph:sparkle', title: 'New collections' }
        ]
      }
    }

    const fallbackContent = buildFallbackHomePageContent({
      tm: (key) => dictionary[key],
      rt: (value) => value
    })

    expect(fallbackContent.announcement.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ icon: 'ph:truck', label: 'Item 1' }),
        expect.objectContaining({ icon: 'ph:leaf', label: 'Item 2' })
      ])
    )
    expect(fallbackContent.hero.stats[0].label).toBe('Softness')
    expect(fallbackContent.socialProof.title).toBe('Social title')
    expect(fallbackContent.usp.items[0].title).toBe('Natural fabrics')
    expect(fallbackContent.usp.description).toBe('USP description')
    expect(fallbackContent.featuredProducts).toEqual({
      id: 'featured-a',
      eyebrow: 'Featured eyebrow',
      title: 'Featured title',
      description: 'Featured description',
      primaryCta: 'All collections',
      collectionHandle: 'women'
    })

    expect(fallbackContent.featuredProductSections).toEqual([fallbackContent.featuredProducts])
    expect(fallbackContent.categoryRail.id).toBe('category-a')
    expect(fallbackContent.categoryRails[0].items[0].collectionHandle).toBe('women')
    expect(fallbackContent.categoryRails[0].primaryCta).toBe('Shop edits')
    expect(fallbackContent.giftCta.icon).toBe('ph:gift')
    expect(fallbackContent.giftCta.imageSrc).toBe('/images/gift-cta.webp')
    expect(fallbackContent.giftCta.imageAlt).toBe('Gift image')
    expect(fallbackContent.brandStory.cta).toBe('Read story')
    expect(fallbackContent.brandStory.imageSrc).toBe('/images/brand-story.webp')
    expect(fallbackContent.brandStory.imageAlt).toBe('Brand story image')
    expect(fallbackContent.shippingProgress.label).toBe('Shipping')
    expect(fallbackContent.shippingProgress.emptyLabel).toBe('Track your progress to free shipping')
    expect(fallbackContent.shippingProgress.actionLabel).toBe('Open cart')
    expect(fallbackContent.reviews.description).toBe('Reviews description')
    expect(fallbackContent.reviews.ratingLabel).toBe('Verified customer reviews')
    expect(fallbackContent.reviews.viewAllLabel).toBe('View all reviews')
    expect(fallbackContent.reviews.items[0].name).toBe('Anna')
    expect(fallbackContent.ugc.handle).toBe('solmio')
    expect(fallbackContent.ugc.description).toBe('UGC description')
    expect(fallbackContent.ugc.ctaLabel).toBe('Follow Solmio')
    expect(fallbackContent.ugc.items[0].href).toBe('https://instagram.com/p/test-post')
    expect(fallbackContent.ugc.items[0].imageSrc).toBe('/images/ugc-01.webp')
    expect(fallbackContent.newsletter.buttonLabel).toBe('Subscribe')
    expect(fallbackContent.newsletter.items[0].title).toBe('Private offers')
  })
})
