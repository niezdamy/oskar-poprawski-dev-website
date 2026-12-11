<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="services" class="section section--panel">
    <div class="wrap split">
      <div class="split__aside">
        <h2 class="section__title">{{ t('services.title') }}</h2>
        <p class="section__intro">{{ t('services.intro') }}</p>
      </div>
      <ul class="service-list">
        <li v-for="(item, index) in tm('services.items')" :key="index" class="service-list__item">
          <h3>{{ rt(item.name) }}</h3>
          <p>{{ rt(item.text) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
