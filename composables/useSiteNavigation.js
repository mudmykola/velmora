export const useSiteNavigation = () => {
  const { t } = useI18n()
  const localePath = useLocalePath()

  return computed(() => [
    { key: 'home', label: t('navigation.home'), to: localePath('/') },
    { key: 'collections', label: t('navigation.collections'), to: localePath('/collections') },
    { key: 'story', label: t('navigation.story'), to: localePath('/about') },
    { key: 'journal', label: t('navigation.journal'), to: localePath('/journal') }
  ])
}
