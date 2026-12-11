<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="medtech" class="section">
    <div class="wrap">
      <div class="medtech__head">
        <h2 class="section__title">{{ t('medtech.title') }}</h2>
        <p class="medtech__intro">{{ t('medtech.intro') }}</p>
      </div>
      <ul class="medtech__points">
        <li v-for="(point, index) in tm('medtech.points')" :key="index">
          <h3>{{ rt(point.name) }}</h3>
          <p>{{ rt(point.text) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
