<script setup>
import { useI18n } from 'vue-i18n'
import { company } from '../config/company.js'

const { t } = useI18n()
const telHref = (phone) => `tel:${phone.replace(/\s+/g, '')}`
</script>

<template>
  <section id="contact" class="contact">
    <div class="wrap">
      <h2 class="contact__title">{{ t('contact.title') }}</h2>
      <p class="contact__text">{{ t('contact.text') }}</p>
      <a class="contact__email" :href="`mailto:${company.email}`">{{ company.email }}</a>

      <dl class="contact__details">
        <div v-if="company.phone">
          <dt>{{ t('contact.phone') }}</dt>
          <dd><a :href="telHref(company.phone)">{{ company.phone }}</a></dd>
        </div>
        <div>
          <dt>{{ t('contact.location') }}</dt>
          <dd>{{ t('contact.locationValue') }}</dd>
        </div>
        <div>
          <dt>{{ t('contact.profiles') }}</dt>
          <dd>
            <a :href="company.linkedin" rel="noopener" target="_blank">LinkedIn</a>
            <a :href="company.github" rel="noopener" target="_blank">GitHub</a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
