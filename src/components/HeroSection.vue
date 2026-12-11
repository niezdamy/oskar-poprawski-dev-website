<script setup>
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <h1 class="hero__headline">{{ t('hero.headline') }}</h1>
      <p class="hero__intro">{{ t('hero.intro') }}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" :href="`mailto:${company.email}`">{{ t('hero.primaryCta') }}</a>
        <a class="btn btn--quiet" href="#services">{{ t('hero.secondaryCta') }}</a>
      </div>
    </div>

    <!-- The pipeline is the page's one animated moment: a signal runs along the track once on load. -->
    <div class="wrap">
      <h2 class="visually-hidden">{{ t('hero.pipelineLabel') }}</h2>
      <ol class="pipeline">
        <li
          v-for="(stage, index) in tm('hero.stages')"
          :key="index"
          class="pipeline__stage"
          :style="{ '--stage': index }"
        >
          <span class="pipeline__node" aria-hidden="true"></span>
          <span class="pipeline__name">{{ rt(stage.name) }}</span>
          <span class="pipeline__text">{{ rt(stage.text) }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
