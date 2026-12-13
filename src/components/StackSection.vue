<script setup>
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'

const { t, tm, rt } = useI18n()
</script>

<template>
  <section id="stack" class="section">
    <div class="wrap split">
      <div class="split__aside">
        <h2 class="section__title">{{ t('stack.title') }}</h2>
        <p class="section__intro">{{ t('stack.intro') }}</p>
      </div>
      <div>
        <div class="stack" role="group" :aria-label="t('stack.groupsLabel')">
          <div v-for="(group, index) in tm('stack.groups')" :key="index" class="stack__group">
            <h3 class="stack__name">{{ rt(group.name) }}</h3>
            <ul class="stack__items">
              <li v-for="(item, itemIndex) in group.items" :key="itemIndex">{{ rt(item) }}</li>
            </ul>
          </div>
        </div>

        <div class="github-callout">
          <div>
            <h3 class="github-callout__title">{{ t('stack.githubTitle') }}</h3>
            <p class="github-callout__text">{{ t('stack.githubText') }}</p>
          </div>
          <a class="btn btn--outline" :href="company.github" target="_blank" rel="noopener">
            {{ t('stack.githubLink') }}<span class="visually-hidden"> {{ t('common.newTab') }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
