<script setup>
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MedtechSection from './components/MedtechSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import JustBreadSection from './components/JustBreadSection.vue'
import StackSection from './components/StackSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ConsentBanner from './components/ConsentBanner.vue'

const { t, locale } = useI18n()

// Keep <html lang>, the tab title and the meta description in step with the chosen language.
watchEffect(() => {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale.value
  document.title = t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
  <SiteHeader />
  <main id="main">
    <HeroSection />
    <MedtechSection />
    <ServicesSection />
    <ExperienceSection />
    <JustBreadSection />
    <StackSection />
    <ContactSection />
  </main>
  <SiteFooter />
  <ConsentBanner />
</template>
