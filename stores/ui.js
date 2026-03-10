export const useUiStore = defineStore('ui', {
  state: () => ({
    isMobileMenuOpen: false
  }),
  actions: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    }
  }
})
