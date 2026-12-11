<script setup>
import { company } from './company.js'

const year = new Date().getFullYear()
const nav = [
  { id: 'uslugi', label: 'Usługi' },
  { id: 'o-mnie', label: 'O mnie' },
  { id: 'kontakt', label: 'Kontakt' },
]
const telHref = (p) => 'tel:' + p.replace(/\s+/g, '')
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand">
        <span class="brand-mark">{{ company.shortName }}</span>
        <span class="brand-name">{{ company.name }}</span>
      </a>
      <nav aria-label="Główna nawigacja">
        <a v-for="item in nav" :key="item.id" :href="'#' + item.id">{{ item.label }}</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <p class="eyebrow">Jednoosobowa działalność gospodarcza</p>
        <h1>{{ company.tagline }}</h1>
        <p class="lead">{{ company.intro }}</p>
        <a class="button" href="#kontakt">Napisz do mnie</a>
      </div>
    </section>

    <section id="uslugi" class="section">
      <div class="container">
        <h2>Usługi</h2>
        <div class="cards">
          <article v-for="s in company.services" :key="s.title" class="card">
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="o-mnie" class="section section-alt">
      <div class="container narrow">
        <h2>O mnie</h2>
        <p>{{ company.about }}</p>
      </div>
    </section>

    <section id="kontakt" class="section">
      <div class="container narrow">
        <h2>Kontakt</h2>
        <p>Chętnie porozmawiam o Twoim projekcie.</p>
        <ul class="contact-list">
          <li>
            <span class="label">E-mail</span>
            <a :href="'mailto:' + company.contact.email">{{ company.contact.email }}</a>
          </li>
          <li v-if="company.contact.phone">
            <span class="label">Telefon</span>
            <a :href="telHref(company.contact.phone)">{{ company.contact.phone }}</a>
          </li>
          <li v-if="company.contact.city">
            <span class="label">Lokalizacja</span>
            <span>{{ company.contact.city }}</span>
          </li>
        </ul>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>{{ company.legal.fullName }}</strong>
        <div v-if="company.legal.address">{{ company.legal.address }}</div>
        <div>
          <span v-if="company.legal.nip">NIP: {{ company.legal.nip }}</span>
          <span v-if="company.legal.nip && company.legal.regon"> · </span>
          <span v-if="company.legal.regon">REGON: {{ company.legal.regon }}</span>
        </div>
      </div>
      <div class="muted">© {{ year }} {{ company.name }}</div>
    </div>
  </footer>
</template>
