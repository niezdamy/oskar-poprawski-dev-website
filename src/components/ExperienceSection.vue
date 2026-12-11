<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="experience" class="section section--panel">
    <div class="wrap split">
      <div class="split__aside">
        <h2 class="section__title">{{ t('experience.title') }}</h2>
      </div>
      <div>
        <ol class="timeline">
          <li v-for="(entry, index) in tm('experience.timeline')" :key="index" class="timeline__entry">
            <span class="timeline__period">{{ rt(entry.period) }}</span>
            <div>
              <h3>{{ rt(entry.org) }}</h3>
              <p>{{ rt(entry.text) }}</p>
            </div>
          </li>
        </ol>

        <div class="facts">
          <div>
            <h3 class="facts__title">{{ t('experience.credentialsTitle') }}</h3>
            <ul class="facts__list">
              <li v-for="(item, index) in tm('experience.credentials')" :key="index">
                <strong>{{ rt(item.name) }}</strong>
                <span>{{ rt(item.detail) }}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="facts__title">{{ t('experience.talksTitle') }}</h3>
            <ul class="facts__list">
              <li v-for="(item, index) in tm('experience.talks')" :key="index">
                <strong>{{ rt(item.name) }}</strong>
                <span>{{ rt(item.detail) }}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="facts__title">{{ t('experience.awardsTitle') }}</h3>
            <ul class="facts__list">
              <li v-for="(item, index) in tm('experience.awards')" :key="index">
                <strong>{{ rt(item.name) }}</strong>
                <span>{{ rt(item.detail) }}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="facts__title">{{ t('experience.sideTitle') }}</h3>
            <p class="facts__text">{{ t('experience.side') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
