export default {
  meta: {
    title: 'Oskar Poprawski – inżynier DevOps dla startupów medycznych',
    description:
      'Inżynier DevOps z Katowic, specjalizujący się w startupach medycznych i healthtech. Certyfikat Google Cloud. Kubernetes, CI/CD, infrastruktura jako kod, monitoring, PostHog i wdrażanie AI.',
  },
  nav: {
    medtech: 'Medtech',
    services: 'Usługi',
    experience: 'Doświadczenie',
    contact: 'Kontakt',
    language: 'Język',
    main: 'Nawigacja główna',
    skip: 'Przejdź do treści',
    menu: 'Menu',
  },
  hero: {
    headline: 'Infrastruktura w chmurze, która wdraża, skaluje się i działa.',
    intro:
      'Nazywam się Oskar Poprawski i jestem niezależnym inżynierem DevOps z Katowic. Specjalizuję się w pracy ze startupami medycznymi. Projektuję, automatyzuję i utrzymuję infrastrukturę w Google Cloud, żeby Twoi programiści mogli zajmować się produktem.',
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
  medtech: {
    title: 'Specjalizacja: startupy medyczne',
    intro:
      'Większość moich ostatnich projektów to healthtech: platforma AI, z której korzystają placówki medyczne, oraz startup tworzący asystenta głosowego dla pacjentów kardiologicznych. Wiem, co się zmienia, gdy dane dotyczą czyjegoś zdrowia.',
    points: [
      {
        name: 'Wrażliwe dane pod kontrolą',
        text: 'Kontrola dostępu, szyfrowanie i ślad audytowy projektowane od pierwszego dnia, a nie doklejane przed audytem.',
      },
      {
        name: 'Niezawodność, na której można polegać',
        text: 'Monitoring i dyżury ustawione pod systemy, na których polegają pacjenci i lekarze.',
      },
      {
        name: 'Tempo startupu',
        text: 'Infrastruktura dopasowana do małego zespołu dziś, która rośnie z każdą rundą finansowania bez przepisywania od zera.',
      },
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
        name: 'Analityka produktowa z PostHog',
        text: 'Jestem entuzjastą PostHoga: zdarzenia, feature flagi i nagrania sesji skonfigurowane tak, żeby zespół widział, jak użytkownicy przyjmują każde wydanie.',
      },
      {
        name: 'Wdrażanie AI w firmie',
        text: 'Sam używam narzędzi AI na co dzień i pomagam firmom wdrażać je bezpiecznie: dobór narzędzi, włączenie ich w codzienną pracę i pipeline’y oraz ochrona wrażliwych danych.',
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
        period: '2022–obecnie',
        org: 'Infermedica',
        text: 'Infrastruktura i wdrożenia dla platformy healthtech opartej na AI, z której korzystają placówki medyczne.',
      },
      {
        period: '2021–2022',
        org: 'Rocksoft',
        text: 'DevOps w software housie tworzącym produkty dla klientów.',
      },
      {
        period: '2019–2021',
        org: 'CardioCube',
        text: 'Startup medtech tworzący oprogramowanie z asystentem głosowym dla pacjentów kardiologicznych.',
      },
      {
        period: '2015–2019',
        org: 'ING Tech Poland',
        text: 'Senior DevOps Engineer w technologii bankowej, dostarczanie w skali korporacyjnej.',
      },
      {
        period: 'Studia',
        org: 'Uniwersytet Śląski w Katowicach',
        text: 'Tytuł inżyniera i magistra, ze specjalizacją w bezpieczeństwie IT.',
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
    awardsTitle: 'Wyróżnienia',
    awards: [{ name: 'Zwycięski zespół', detail: 'Hackathon open data' }],
  },
  justBread: {
    title: 'Just Bread',
    intro:
      'Współtworzyłem Just Bread, aplikację we Flutterze, która prowadzi domowych piekarzy krok po kroku przez chleb, zakwas i pizzę, z minutnikami i kalkulatorem hydratacji. Ja ją zaprogramowałem, a zaprzyjaźniona projektantka UX ją zaprojektowała. Zaczęła się jako hobby, a znalazła użytkowników daleko poza Polską.',
    link: 'Odwiedź justbread.app',
    statsLabel: 'Just Bread w liczbach',
    stats: [
      { value: '2000+', label: 'pobrań na iOS i Androida' },
      { value: '75%', label: 'użytkowników spoza Polski' },
      { value: 'Top 100', label: 'aplikacji Jedzenie i napoje w App Store' },
      { value: '5/5', label: 'ocena w App Store, 4,5/5 w Google Play' },
    ],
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
