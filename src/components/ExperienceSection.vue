<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()

// Four fact blocks below the timeline, two by two on wide screens.
const factGroups = [
  { title: 'credentialsTitle', list: 'credentials' },
  { title: 'awardsTitle', list: 'awards' },
  { title: 'talksTitle', list: 'talks' },
  { title: 'communityTitle', list: 'community' },
]
</script>

<template>
  <section id="experience" class="section">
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
          <div v-for="group in factGroups" :key="group.list">
            <h3 class="facts__title">{{ t(`experience.${group.title}`) }}</h3>
            <ul class="facts__list">
              <li v-for="(item, index) in tm(`experience.${group.list}`)" :key="index">
                <a v-if="item.url" class="facts__link" :href="rt(item.url)" target="_blank" rel="noopener">
                  {{ rt(item.name) }}<span class="visually-hidden"> {{ t('common.newTab') }}</span>
                </a>
                <strong v-else>{{ rt(item.name) }}</strong>
                <span>{{ rt(item.detail) }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
