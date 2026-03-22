const COLOR_SWATCH_MAP = {
  бірюзовий: '#4aa7a0',
  морськахвиля: '#2f7c88',
  кремовий: '#e7d9c9',
  білий: '#f5f2ea',
  світлосірий: '#c8c5bf',
  синій: '#3f5f9a',
  тіфані: '#81d8d0',
  пудровий: '#d9a8b4',
  пудрова: '#d9a8b4',
  рожевий: '#d88fa5',
  рожева: '#d88fa5',
  бордовий: '#7d2b3d',
  коричневий: '#7a5a45',
  жовтий: '#f6cf2f',
  жовта: '#f6cf2f',
  капучіно: '#b79274',
  зелений: '#5d7f59',
  гірчичний: '#b98d2f',
  бежевий: '#d7c3a7',
  бежева: '#d7c3a7',
  орхідея: '#bf83b8',
  вишня: '#8f3348',
  оливковий: '#70745f',
  хакі: '#838067',
  теракота: '#c7856d',
  сірий: '#a7a29b',
  графіт: '#595853',
  чорний: '#2e2c2a',
  пудра: '#d8adb5',
  biryuzovyy: '#4aa7a0',
  biryuzovij: '#4aa7a0',
  biryuzovyi: '#4aa7a0',
  biryuzoviy: '#4aa7a0',
  tiffany: '#81d8d0',
  morskakhvylya: '#2f7c88',
  morskahvylya: '#2f7c88',
  morska: '#2f7c88',
  khvylya: '#2f7c88',
  kremovyy: '#e7d9c9',
  kremovij: '#e7d9c9',
  kremovyi: '#e7d9c9',
  kremoviy: '#e7d9c9',
  krem: '#e7d9c9',
  sand: '#d8c3aa',
  beige: '#d7c3a7',
  beigee: '#d7c3a7',
  beigeva: '#d7c3a7',
  beigevyy: '#d7c3a7',
  white: '#f5f2ea',
  bilyy: '#f5f2ea',
  bilij: '#f5f2ea',
  biliy: '#f5f2ea',
  moloko: '#f3ede3',
  orchid: '#bf83b8',
  orkhideya: '#bf83b8',
  orchideya: '#bf83b8',
  cherry: '#8f3348',
  vyshnya: '#8f3348',
  vishnya: '#8f3348',
  olive: '#70745f',
  khaki: '#838067',
  blue: '#3f5f9a',
  syniy: '#3f5f9a',
  synii: '#3f5f9a',
  tiffanyblue: '#81d8d0',
  tiffani: '#81d8d0',
  powder: '#d9a8b4',
  powderpink: '#d9a8b4',
  pudrovyy: '#d9a8b4',
  pudroviy: '#d9a8b4',
  pudrova: '#d9a8b4',
  rose: '#d88fa5',
  rozhevyy: '#d88fa5',
  rozheviy: '#d88fa5',
  burgundy: '#7d2b3d',
  bordovyy: '#7d2b3d',
  bordoviy: '#7d2b3d',
  brown: '#7a5a45',
  korychnevyy: '#7a5a45',
  korychneviy: '#7a5a45',
  yellow: '#f6cf2f',
  zhovtyy: '#d7ad3b',
  zhovtiy: '#d7ad3b',
  cappuccino: '#b79274',
  kapuchino: '#b79274',
  green: '#5d7f59',
  zelenyy: '#5d7f59',
  zeleniy: '#5d7f59',
  mustard: '#b98d2f',
  hirchychnyy: '#b98d2f',
  hirchychniy: '#b98d2f',
  lightgray: '#c8c5bf',
  svitlosiryy: '#c8c5bf',
  svitlosiriy: '#c8c5bf',
  clay: '#c7856d',
  terracotta: '#c7856d',
  grey: '#a7a29b',
  gray: '#a7a29b',
  siryy: '#a7a29b',
  siriy: '#a7a29b',
  graphit: '#595853',
  graphite: '#595853',
  black: '#2e2c2a',
  chornyy: '#2e2c2a',
  chorniy: '#2e2c2a',
  pink: '#d79ca7',
  pudra: '#d8adb5'
}

export const normalizeColorKey = (color) => {
  return String(color || '')
    .toLowerCase()
    .replace(/[^a-zа-яіїєґ0-9]/gi, '')
}

export const resolveColorSwatch = (color) => {
  const normalizedKey = normalizeColorKey(color)

  if (COLOR_SWATCH_MAP[normalizedKey]) {
    return COLOR_SWATCH_MAP[normalizedKey]
  }

  if (!normalizedKey) {
    return '#d7cec2'
  }

  let hash = 0

  for (let index = 0; index < normalizedKey.length; index += 1) {
    hash = normalizedKey.charCodeAt(index) + ((hash << 5) - hash)
  }

  const hue = Math.abs(hash) % 360
  return `hsl(${hue} 28% 68%)`
}
