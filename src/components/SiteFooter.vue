<script setup>
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'
import { analyticsEnabled, reopenConsent, track } from '../analytics.js'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap site-footer__inner">
      <div class="site-footer__legal">
        <span>{{ company.legalName }}</span>
        <span v-if="company.address">{{ company.address }}</span>
        <span v-if="company.nip">{{ t('footer.nip') }}: {{ company.nip }}</span>
        <span v-if="company.regon">{{ t('footer.regon') }}: {{ company.regon }}</span>
      </div>
      <nav class="site-footer__links" :aria-label="t('footer.profiles')">
        <a :href="company.linkedin" target="_blank" rel="noopener" @click="track('profile_link_clicked', { platform: 'linkedin', location: 'footer' })">LinkedIn<span class="visually-hidden"> {{ t('common.newTab') }}</span></a>
        <a :href="company.github" target="_blank" rel="noopener" @click="track('profile_link_clicked', { platform: 'github', location: 'footer' })">GitHub<span class="visually-hidden"> {{ t('common.newTab') }}</span></a>
      </nav>
      <button v-if="analyticsEnabled" type="button" class="site-footer__consent" @click="reopenConsent">
        {{ t('consent.settings') }}
      </button>
      <span>© {{ year }} {{ company.name }}. {{ t('footer.rights') }}</span>
    </div>
  </footer>
</template>
