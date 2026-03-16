const BADGE_STYLE_MAP = {
  'badge:new': 'bg-[rgba(218,236,227,0.96)] text-[color:var(--color-ink)] border border-[rgba(29,158,117,0.18)]',
  'badge:bestseller': 'bg-[rgba(248,225,214,0.96)] text-[color:var(--color-ink)] border border-[rgba(201,122,99,0.18)]',
  'badge:top-seller': 'bg-[rgba(224,231,221,0.96)] text-[color:var(--color-ink)] border border-[rgba(95,107,87,0.18)]',
  'badge:sale': 'bg-[rgba(249,221,221,0.96)] text-[color:var(--color-ink)] border border-[rgba(194,68,68,0.18)]',
  'badge:discount': 'bg-[rgba(249,221,221,0.96)] text-[color:var(--color-ink)] border border-[rgba(194,68,68,0.18)]',
  'badge:limited': 'bg-[rgba(229,224,242,0.96)] text-[color:var(--color-ink)] border border-[rgba(72,65,109,0.18)]',
  'badge:premium': 'bg-[rgba(244,233,204,0.96)] text-[color:var(--color-ink)] border border-[rgba(209,177,112,0.18)]',
  'badge:exclusive': 'bg-[rgba(221,232,244,0.96)] text-[color:var(--color-ink)] border border-[rgba(56,82,112,0.18)]',
  'badge:recommended': 'bg-[rgba(241,236,230,0.96)] text-[color:var(--color-ink)] border border-[rgba(95,107,87,0.12)]',
  'badge:popular': 'bg-[rgba(241,236,230,0.96)] text-[color:var(--color-ink)] border border-[rgba(95,107,87,0.12)]'
}

export const getProductBadgeTags = (tags = []) => {
  return tags.filter((tag) => typeof tag === 'string' && tag.startsWith('badge:'))
}

export const getProductBadgeClass = (tag) => {
  return BADGE_STYLE_MAP[tag] || 'bg-[rgba(241,236,230,0.96)] text-[color:var(--color-ink)] border border-[rgba(95,107,87,0.12)]'
}
