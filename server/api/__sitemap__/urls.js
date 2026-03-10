export default defineEventHandler(() => {
  return [
    {
      loc: '/',
      changefreq: 'weekly',
      priority: 1
    },
    {
      loc: '/collections',
      changefreq: 'weekly',
      priority: 0.9
    },
    {
      loc: '/about',
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: '/journal',
      changefreq: 'monthly',
      priority: 0.5
    }
  ]
})
