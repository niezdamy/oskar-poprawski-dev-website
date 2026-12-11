<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="just-bread" class="section section--panel">
    <div class="wrap split">
      <div class="split__aside">
        <h2 class="section__title">{{ t('justBread.title') }}</h2>
        <a class="btn btn--outline justbread__link" href="https://justbread.app" target="_blank" rel="noopener">
          {{ t('justBread.link') }}
        </a>
      </div>
      <div>
        <p class="justbread__intro">{{ t('justBread.intro') }}</p>
        <dl class="justbread__stats" :aria-label="t('justBread.statsLabel')">
          <div v-for="(stat, index) in tm('justBread.stats')" :key="index" class="justbread__stat">
            <dt>{{ rt(stat.label) }}</dt>
            <dd>{{ rt(stat.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
