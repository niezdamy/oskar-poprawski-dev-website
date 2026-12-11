export default {
  meta: {
    title: 'Oskar Poprawski – DevOps i chmura',
    description:
      'Niezależny inżynier DevOps z Katowic. Google Cloud, CI/CD, infrastruktura jako kod i monitoring dla zespołów tworzących oprogramowanie.',
  },
  nav: {
    services: 'Usługi',
    experience: 'Doświadczenie',
    contact: 'Kontakt',
    language: 'Język',
    main: 'Nawigacja główna',
    skip: 'Przejdź do treści',
  },
  hero: {
    headline: 'Infrastruktura w chmurze, która wdraża, skaluje się i działa.',
    intro:
      'Nazywam się Oskar Poprawski i jestem niezależnym inżynierem DevOps z Katowic. Projektuję, automatyzuję i utrzymuję infrastrukturę w Google Cloud, żeby Twoi programiści mogli zajmować się produktem.',
    primaryCta: 'Napisz do mnie',
    secondaryCta: 'Zobacz usługi',
    pipelineLabel: 'Jak wygląda typowa współpraca',
    stages: [
      { name: 'Audyt', text: 'Przegląd obecnej konfiguracji, kosztów i ryzyk.' },
      { name: 'Automatyzacja', text: 'Pipeline’y CI/CD i infrastruktura jako kod.' },
      { name: 'Wdrożenie', text: 'Powtarzalne wydania na Google Cloud i Kubernetes.' },
      { name: 'Obserwacja', text: 'Monitoring i alerty, którym zespół ufa.' },
    ],
  },
  services: {
    title: 'Usługi',
    intro: 'Konkretna praca wykonywana osobiście, dla zespołów, które potrzebują doświadczonego inżyniera DevOps bez zatrudniania na etat.',
    items: [
      {
        name: 'Architektura chmurowa',
        text: 'Projektowanie i migracja systemów do Google Cloud z rozsądnymi ustawieniami kosztów, bezpieczeństwa i skalowania.',
      },
      {
        name: 'CI/CD i automatyzacja wydań',
        text: 'Pipeline’y, które budują, testują i wdrażają każdą zmianę tak samo, więc wydanie przestaje być wydarzeniem.',
      },
      {
        name: 'Infrastruktura jako kod',
        text: 'Środowiska opisane w kodzie pod kontrolą wersji, przeglądane jak każda inna zmiana i łatwe do odtworzenia.',
      },
      {
        name: 'Kubernetes i kontenery',
        text: 'Platformy kontenerowe dopasowane do ruchu i zrozumiałe dla programistów.',
      },
      {
        name: 'Monitoring i niezawodność',
        text: 'Dashboardy, alerty i dyżury, które wychwytują problemy, zanim zauważą je klienci.',
      },
      {
        name: 'Bezpieczeństwo',
        text: 'Kontrola dostępu, obsługa sekretów i reguły sieciowe sprawdzone okiem osoby z doświadczeniem w IT security.',
      },
    ],
  },
  experience: {
    title: 'Doświadczenie',
    timeline: [
      {
        period: 'Obecnie',
        org: 'Infermedica',
        text: 'Infrastruktura i wdrożenia dla platformy healthtech opartej na AI, z której korzystają placówki medyczne.',
      },
      {
        period: '2013–2017',
        org: 'ING Tech Poland',
        text: 'Senior DevOps Engineer w technologii bankowej: ponad cztery lata dostarczania w skali korporacyjnej.',
      },
      {
        period: 'Studia',
        org: 'Uniwersytet Śląski w Katowicach',
        text: 'Wykształcenie informatyczne ze specjalizacją w bezpieczeństwie.',
      },
    ],
    credentialsTitle: 'Certyfikaty',
    credentials: [
      { name: 'Google Cloud Certified Professional Cloud DevOps Engineer', detail: 'Wydany w 2024' },
      { name: 'Odznaki Google Cloud Skill Badges', detail: '9 odznak, 52 laboratoria praktyczne' },
    ],
    talksTitle: 'Wystąpienia',
    talks: [
      { name: 'Cloud thinking: jak chmura publiczna zmienia pracę programisty', detail: 'Meetup ING Tech Poland, Katowice' },
      { name: 'Interfejsy głosowe', detail: 'Charytatywny meetup Santa Cloud 5, Women in Technology Poland, 2019' },
    ],
    sideTitle: 'Po godzinach',
    side:
      'Just Bread, aplikacja we Flutterze do domowego pieczenia chleba z przepisami krok po kroku, timerami i kalkulatorem hydracji. Stworzona razem z zaprzyjaźnioną projektantką UX i wydana na iOS i Androida.',
  },
  contact: {
    title: 'Porozmawiajmy o Twojej infrastrukturze.',
    text: 'Napisz, na czym działa Twój system i co przeszkadza w pracy. Odpowiadam w ciągu dwóch dni roboczych.',
    email: 'E-mail',
    phone: 'Telefon',
    location: 'Lokalizacja',
    locationValue: 'Katowice. Zdalnie w całej Europie.',
    profiles: 'Profile',
  },
  footer: {
    nip: 'NIP',
    regon: 'REGON',
    rights: 'Wszelkie prawa zastrzeżone.',
  },
}
