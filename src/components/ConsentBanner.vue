<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { analyticsEnabled, consent, setConsent } from '../analytics.js'

const { t } = useI18n()

// Rendered only in the browser: the prerendered HTML never carries the banner.
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <section
    v-if="mounted && analyticsEnabled && consent === 'pending'"
    class="consent"
    :aria-label="t('consent.label')"
  >
    <div class="wrap consent__inner">
      <p class="consent__text">{{ t('consent.text') }}</p>
      <div class="consent__actions">
        <button type="button" class="btn btn--primary consent__btn" @click="setConsent('granted')">
          {{ t('consent.accept') }}
        </button>
        <button type="button" class="btn btn--quiet consent__btn" @click="setConsent('denied')">
          {{ t('consent.decline') }}
        </button>
      </div>
    </div>
  </section>
</template>
