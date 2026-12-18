<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'
import { track } from '../analytics.js'

const { t, tm, rt } = useI18n()

const stages = computed(() => tm('hero.stages'))

// The engagement runs like a rhythm strip: one heartbeat per stage, drawn once on load.
// Each beat sits at the left edge of its stage's column, so the spike lines up with the text below.
const SEGMENT = 300
const BASE = 70
function beat(x) {
  return [
    `L ${x + 24} ${BASE}`,
    `Q ${x + 32} ${BASE - 12} ${x + 40} ${BASE}`,
    `L ${x + 48} ${BASE}`,
    `L ${x + 53} ${BASE + 8}`,
    `L ${x + 60} ${BASE - 58}`,
    `L ${x + 68} ${BASE + 20}`,
    `L ${x + 74} ${BASE}`,
    `L ${x + 90} ${BASE}`,
    `Q ${x + 104} ${BASE - 20} ${x + 118} ${BASE}`,
  ].join(' ')
}
const trace = computed(() => {
  const count = stages.value.length
  let d = `M 0 ${BASE}`
  for (let i = 0; i < count; i++) d += ' ' + beat(i * SEGMENT)
  return `${d} L ${count * SEGMENT} ${BASE}`
})
const viewBox = computed(() => `0 0 ${stages.value.length * SEGMENT} 100`)
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <h1 class="hero__headline">{{ t('hero.headline') }}</h1>
      <p class="hero__intro">{{ t('hero.intro') }}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" :href="`mailto:${company.email}`" @click="track('hero_cta_clicked', { cta: 'contact_email' })">{{ t('hero.primaryCta') }}</a>
        <a class="btn btn--quiet" href="#services" @click="track('hero_cta_clicked', { cta: 'view_services' })">{{ t('hero.secondaryCta') }}</a>
      </div>
    </div>

    <!-- The page's one animated moment: the trace draws once, and each stage appears as its beat passes. -->
    <div class="strip">
      <div class="wrap">
        <h2 class="strip__label">{{ t('hero.pipelineLabel') }}</h2>
        <svg class="strip__trace" :viewBox="viewBox" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path :d="trace" pathLength="1" vector-effect="non-scaling-stroke" />
        </svg>
        <ol class="strip__stages">
          <li v-for="(stage, index) in stages" :key="index" class="strip__stage" :style="{ '--stage': index }">
            <span class="strip__name">{{ rt(stage.name) }}</span>
            <span class="strip__text">{{ rt(stage.text) }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
