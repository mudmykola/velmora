export const useSiteNavigation = () => {
  const { t } = useI18n()

  return computed(() => [
    { key: 'home', label: t('navigation.home'), to: '/' },
    { key: 'collection', label: t('navigation.collection'), to: '/collection' },
    { key: 'story', label: t('navigation.story'), to: '/about' },
    { key: 'journal', label: t('navigation.journal'), to: '/journal' }
  ])
}
