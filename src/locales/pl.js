export default {
  meta: {
    title: 'Oskar Poprawski – inżynier DevOps dla startupów medycznych',
    description:
      'Inżynier DevOps z Katowic z ponad 11-letnim doświadczeniem w IT, specjalizujący się w startupach medycznych i healthtech. Certyfikat Google Cloud. Kubernetes, CI/CD, infrastruktura jako kod, monitoring, PostHog i AI. Prowadzi projekty programistyczne od początku do końca z użyciem narzędzi AI, takich jak Claude Code.',
  },
  nav: {
    medtech: 'Medtech',
    services: 'Usługi',
    experience: 'Doświadczenie',
    stack: 'Technologie',
    contact: 'Kontakt',
    language: 'Język',
    main: 'Nawigacja główna',
    skip: 'Przejdź do treści',
    menu: 'Menu',
  },
  hero: {
    headline: 'Infrastruktura w chmurze, która wdraża, skaluje się i działa.',
    intro:
      'Nazywam się Oskar Poprawski i jestem niezależnym inżynierem DevOps z Katowic z ponad 11-letnim doświadczeniem w IT. Specjalizuję się w pracy ze startupami medycznymi. Projektuję, automatyzuję i utrzymuję infrastrukturę w Google Cloud, żeby Twoi programiści mogli zajmować się produktem. Prowadzę też całe projekty od początku do końca, od architektury po produkcję, pracując z narzędziami AI, takimi jak Claude Code.',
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
        name: 'Projekty od początku do końca, z AI',
        text: 'Prowadzę produkt samodzielnie od pomysłu do produkcji: architektura, kod aplikacji, infrastruktura, wdrożenie i monitoring. Na co dzień pracuję z Claude Code i innymi narzędziami AI, więc mały projekt idzie w tempie zespołu.',
      },
      {
        name: 'CI/CD i infrastruktura jako kod',
        text: 'Pipeline’y, które budują, testują i wdrażają każdą zmianę tak samo, oraz środowiska opisane w kodzie pod kontrolą wersji, łatwe do odtworzenia.',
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
      {
        name: 'Google Cloud Certified Professional Cloud DevOps Engineer',
        detail: 'Zdany w grudniu 2024. Do sprawdzenia na Credly.',
        url: 'https://www.credly.com/badges/94f7bad6-7b33-4721-a388-5e7e08212770',
      },
      {
        name: 'Odznaki Google Cloud Skill Badges',
        detail: '9 odznak, 52 laboratoria praktyczne. Zobacz profil Skills Boost.',
        url: 'https://www.cloudskillsboost.google/public_profiles/1bd9a13d-7de0-486e-9153-8fb0ddc03512',
      },
    ],
    awardsTitle: 'Wyróżnienia',
    awards: [
      {
        name: 'Pierwsze miejsce z zespołem',
        detail: 'Hackathon Open Data 2019, organizowany przez administrację rządową i NASK',
      },
    ],
    talksTitle: 'Wystąpienia',
    talks: [
      { name: 'Jak programiści mogą lepiej współpracować z biznesem', detail: 'Meetup CodeBB, 2021' },
      { name: 'Cloud thinking: jak chmura publiczna zmienia pracę programisty', detail: 'Meetup MeeTech, ING Tech Poland, Katowice, 2019' },
      { name: 'Interfejsy głosowe', detail: 'Charytatywny meetup Santa Cloud 5, Women in Technology Poland, 2019' },
    ],
    communityTitle: 'Nauczanie i społeczność',
    community: [
      { name: 'Mentor na hackathonie HackOne', detail: 'Z ramienia ING Tech Poland, 2019' },
      { name: 'Współorganizacja konferencji Cloudyna', detail: 'Razem ze społecznością Gruba.IT, 2019' },
      { name: 'Instruktor .NET w programie Corporate Readiness Certificate', detail: 'Ścieżka Developer’s Journey dla studentów, 2018 i 2019' },
      { name: 'Wewnętrzne szkolenia z C# i .NET', detail: 'Prowadzący w ING Tech Poland, 2018' },
    ],
  },
  stack: {
    title: 'Narzędzia, z którymi pracuję',
    intro:
      'Zaczynałem jako full-stack developer .NET, więc czytam kod Twojej aplikacji, a nie tylko Terraform. Dobre oprogramowanie powstaje wtedy, gdy rozumie się wartość, jaką ma dać biznesowi.',
    groupsLabel: 'Technologie według obszarów',
    groups: [
      { name: 'Chmura', items: ['Google Cloud (główna platforma)', 'AWS', 'Azure'] },
      { name: 'Dostarczanie', items: ['Terraform', 'Docker', 'Kubernetes', 'Pipeline’y CI/CD'] },
      { name: 'Kod', items: ['C# i .NET', 'TypeScript i JavaScript', 'Angular i Vue', 'Flutter'] },
      { name: 'Dane', items: ['SQL Server', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB'] },
      { name: 'Produkt', items: ['PostHog', 'Figma'] },
      { name: 'AI', items: ['Claude Code', 'Claude', 'AI w pipeline’ach CI/CD'] },
    ],
    githubTitle: 'Kod na widoku',
    githubText: 'Projekty poboczne, eksperymenty i narzędzia, które testuję, trzymam na GitHubie.',
    githubLink: 'Zobacz mój GitHub',
  },
  justBread: {
    title: 'Just Bread',
    intro:
      'Współtworzyłem Just Bread, aplikację we Flutterze, która prowadzi domowych piekarzy krok po kroku przez chleb, zakwas i pizzę, z minutnikami i kalkulatorem hydratacji. Ja ją zaprogramowałem, a zaprzyjaźniona projektantka UX ją zaprojektowała. Od zera wiedzy o aplikacjach mobilnych do aplikacji w App Store i Google Play doszedłem w półtora miesiąca. Aplikacja zaczęła się jako hobby, a znalazła użytkowników daleko poza Polską.',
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
  common: {
    newTab: '(otwiera się w nowej karcie)',
  },
  consent: {
    label: 'Zgoda na analitykę',
    text: 'Korzystam z PostHoga i Google Analytics, żeby wiedzieć, jak odwiedzający używają tej strony. Za Twoją zgodą zapiszą pliki cookie. Bez niej PostHog liczy wizyty anonimowo, bez cookies, a Google Analytics się nie wczytuje.',
    accept: 'Akceptuj cookies',
    decline: 'Odrzuć cookies',
    settings: 'Zmień ustawienia cookies',
  },
  footer: {
    nip: 'NIP',
    regon: 'REGON',
    rights: 'Wszelkie prawa zastrzeżone.',
    profiles: 'Profile',
  },
}
