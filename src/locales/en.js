export default {
  meta: {
    title: 'Oskar Poprawski – DevOps Engineer for healthtech and medical startups',
    description:
      'DevOps engineer from Katowice, Poland, working with healthtech and medical startups. Google Cloud certified. Kubernetes, CI/CD, infrastructure as code, observability, PostHog and AI adoption.',
  },
  nav: {
    medtech: 'Medtech',
    services: 'Services',
    experience: 'Experience',
    contact: 'Contact',
    language: 'Language',
    main: 'Main navigation',
    skip: 'Skip to content',
    menu: 'Menu',
  },
  hero: {
    headline: 'Cloud infrastructure that ships, scales and stays up.',
    intro:
      "I'm Oskar Poprawski, an independent DevOps engineer from Katowice who specialises in medical and healthtech startups. I design, automate and look after cloud infrastructure on Google Cloud, so your developers can spend their time on the product.",
    primaryCta: 'Write to me',
    secondaryCta: 'See services',
    pipelineLabel: 'How a typical engagement runs',
    stages: [
      { name: 'Audit', text: 'Review your setup, costs and risks.' },
      { name: 'Automate', text: 'CI/CD pipelines and infrastructure as code.' },
      { name: 'Deploy', text: 'Repeatable releases to Google Cloud and Kubernetes.' },
      { name: 'Observe', text: 'Monitoring and alerts your team can trust.' },
    ],
  },
  medtech: {
    title: 'Focused on medical startups',
    intro:
      'Most of my recent work has been in healthtech: an AI platform used by healthcare providers and a voice-assistant startup for cardiac patients. I know what changes when the data describes people’s health.',
    points: [
      {
        name: 'Sensitive data, handled with care',
        text: 'Access control, encryption and audit trails designed in from day one, not bolted on before an audit.',
      },
      {
        name: 'Reliability people can count on',
        text: 'Monitoring and on-call set up for systems that patients and clinicians rely on.',
      },
      {
        name: 'Built for startup pace',
        text: 'Infrastructure that fits a small team today and grows with each funding round, without a rewrite.',
      },
    ],
  },
  services: {
    title: 'Services',
    intro: 'Hands-on work, done by me, for teams that need a senior DevOps engineer without a full-time hire.',
    items: [
      {
        name: 'Cloud architecture',
        text: 'Designing and migrating workloads on Google Cloud with sensible defaults for cost, security and growth.',
      },
      {
        name: 'CI/CD and release automation',
        text: 'Pipelines that build, test and deploy every change the same way, so releases stop being an event.',
      },
      {
        name: 'Infrastructure as code',
        text: 'Your environments described in version-controlled code, reviewed like any other change and easy to recreate.',
      },
      {
        name: 'Kubernetes and containers',
        text: 'Container platforms that are right-sized for your traffic and understandable for your developers.',
      },
      {
        name: 'Monitoring and reliability',
        text: 'Dashboards, alerts and on-call practices that catch problems before your customers do.',
      },
      {
        name: 'Product analytics with PostHog',
        text: 'I’m a PostHog enthusiast: event tracking, feature flags and session replay set up so your team sees how each release lands with users.',
      },
      {
        name: 'AI adoption in your team',
        text: 'I use AI tools every day in my own work, and I help companies adopt them safely: choosing the right tools, building them into everyday workflows and pipelines, and keeping sensitive data where it belongs.',
      },
      {
        name: 'Security hardening',
        text: 'Access control, secrets handling and network rules reviewed with an IT security background.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    timeline: [
      {
        period: '2022–now',
        org: 'Infermedica',
        text: 'Infrastructure and delivery for an AI healthtech platform used by healthcare providers.',
      },
      {
        period: '2021–2022',
        org: 'Rocksoft',
        text: 'DevOps engineering at a software house building products for clients.',
      },
      {
        period: '2019–2021',
        org: 'CardioCube',
        text: 'Medtech startup building voice-assistant software for cardiac patients.',
      },
      {
        period: '2015–2019',
        org: 'ING Tech Poland',
        text: 'Senior DevOps Engineer in banking technology, delivering at enterprise scale.',
      },
      {
        period: 'Studies',
        org: 'University of Silesia in Katowice',
        text: 'Engineer’s degree (BEng) and Master’s degree (MSc), with a focus on IT security.',
      },
    ],
    credentialsTitle: 'Certification',
    credentials: [
      { name: 'Google Cloud Certified Professional Cloud DevOps Engineer', detail: 'Issued 2024' },
      { name: 'Google Cloud skill badges', detail: '9 badges, 52 hands-on labs' },
    ],
    talksTitle: 'Talks',
    talks: [
      { name: 'Cloud thinking: how the public cloud changes the way developers work', detail: 'ING Tech Poland meetup, Katowice' },
      { name: 'Voice interfaces', detail: 'Santa Cloud 5 charity meetup, Women in Technology Poland, 2019' },
    ],
    awardsTitle: 'Recognition',
    awards: [{ name: 'Winning team', detail: 'Open data hackathon' }],
  },
  justBread: {
    title: 'Just Bread',
    intro:
      'I co-created Just Bread, a Flutter app that guides home bakers step by step through bread, sourdough and pizza, with timers and a hydration calculator. I built the app; a UX designer friend designed it. It started as a hobby project and found an audience far beyond Poland.',
    link: 'Visit justbread.app',
    statsLabel: 'Just Bread in numbers',
    stats: [
      { value: '2,000+', label: 'downloads on iOS and Android' },
      { value: '75%', label: 'of users outside Poland' },
      { value: 'Top 100', label: 'Food & Drink apps in the App Store' },
      { value: '5/5', label: 'App Store rating, 4.5/5 on Google Play' },
    ],
  },
  contact: {
    title: "Let's talk about your infrastructure.",
    text: 'Tell me what you are running and what is getting in the way. I reply within two working days.',
    email: 'E-mail',
    phone: 'Phone',
    location: 'Location',
    locationValue: 'Katowice, Poland. Remote across Europe.',
    profiles: 'Profiles',
  },
  footer: {
    nip: 'Tax ID (NIP)',
    regon: 'REGON',
    rights: 'All rights reserved.',
  },
}
