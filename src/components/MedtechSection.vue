<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="medtech" class="section section--panel">
    <div class="wrap">
      <h2 class="section__title medtech__title">{{ t('medtech.title') }}</h2>
      <p class="section__intro">{{ t('medtech.intro') }}</p>
      <ul class="medtech__points">
        <li v-for="(point, index) in tm('medtech.points')" :key="index">
          <h3>{{ rt(point.name) }}</h3>
          <p>{{ rt(point.text) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
