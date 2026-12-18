<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, rememberLocale, syncLocalePath } from '../i18n.js'
import { company } from '../config/company.js'
import { log, track } from '../analytics.js'

const { t, locale } = useI18n()

const links = [
  { href: '#medtech', key: 'nav.medtech' },
  { href: '#services', key: 'nav.services' },
  { href: '#experience', key: 'nav.experience' },
  { href: '#stack', key: 'nav.stack' },
  { href: '#contact', key: 'nav.contact' },
]

// Narrow screens: the nav collapses into a disclosure menu.
const menuOpen = ref(false)
const menuButton = ref(null)
const firstMenuLink = ref(null)

async function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) {
    await nextTick()
    firstMenuLink.value?.[0]?.focus()
  }
}

function closeMenu({ restoreFocus = false } = {}) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) menuButton.value?.focus()
}

function onKeydown(event) {
  if (event.key === 'Escape') closeMenu({ restoreFocus: true })
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

function setLocale(next) {
  const previous = locale.value
  if (previous !== next) {
    track('language_changed', { from_locale: previous, to_locale: next })
    log('info', 'language_changed', { from_locale: previous, to_locale: next })
  }
  locale.value = next
  rememberLocale(next)
  syncLocalePath(next)
}
</script>

<template>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a href="#" class="wordmark">{{ company.name }}</a>

      <nav class="site-nav" :aria-label="t('nav.main')">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ t(link.key) }}</a>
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

      <button
        ref="menuButton"
        type="button"
        class="menu-button"
        aria-controls="mobile-menu"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        <span class="menu-button__bars" :class="{ 'is-open': menuOpen }" aria-hidden="true"></span>
        <span class="menu-button__label">{{ t('nav.menu') }}</span>
      </button>
    </div>

    <nav v-show="menuOpen" id="mobile-menu" class="mobile-menu" :aria-label="t('nav.main')">
      <a
        v-for="link in links"
        :key="link.href"
        ref="firstMenuLink"
        :href="link.href"
        @click="closeMenu()"
      >
        {{ t(link.key) }}
      </a>
    </nav>
  </header>
</template>
