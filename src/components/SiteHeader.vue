<script setup>
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, rememberLocale } from '../i18n.js'
import { company } from '../config/company.js'

const { t, locale } = useI18n()

function setLocale(next) {
  locale.value = next
  rememberLocale(next)
}
</script>

<template>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a href="#" class="wordmark">{{ company.name }}</a>
      <nav class="site-nav" :aria-label="t('nav.main')">
        <a href="#services">{{ t('nav.services') }}</a>
        <a href="#experience">{{ t('nav.experience') }}</a>
        <a href="#contact">{{ t('nav.contact') }}</a>
      </nav>
      <div class="lang-switch" role="group" :aria-label="t('nav.language')">
        <button
          v-for="code in SUPPORTED_LOCALES"
          :key="code"
          type="button"
          :aria-pressed="locale === code"
          :lang="code"
          @click="setLocale(code)"
        >
          {{ code.toUpperCase() }}
        </button>
      </div>
    </div>
  </header>
</template>
