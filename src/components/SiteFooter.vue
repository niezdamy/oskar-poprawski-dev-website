<script setup>
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'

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
      <span>© {{ year }} {{ company.name }}. {{ t('footer.rights') }}</span>
    </div>
  </footer>
</template>
