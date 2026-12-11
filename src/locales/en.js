export default {
  meta: {
    title: 'Oskar Poprawski – DevOps and cloud engineering',
    description:
      'Independent DevOps engineer from Katowice. Google Cloud, CI/CD, infrastructure as code and monitoring for software teams.',
  },
  nav: {
    services: 'Services',
    experience: 'Experience',
    contact: 'Contact',
    language: 'Language',
    main: 'Main navigation',
    skip: 'Skip to content',
  },
  hero: {
    headline: 'Cloud infrastructure that ships, scales and stays up.',
    intro:
      "I'm Oskar Poprawski, an independent DevOps engineer based in Katowice. I design, automate and look after cloud infrastructure on Google Cloud, so your developers can spend their time on the product.",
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
        name: 'Security hardening',
        text: 'Access control, secrets handling and network rules reviewed with an IT security background.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    timeline: [
      {
        period: 'Today',
        org: 'Infermedica',
        text: 'Infrastructure and delivery for an AI healthtech platform used by healthcare providers.',
      },
      {
        period: '2013–2017',
        org: 'ING Tech Poland',
        text: 'Senior DevOps Engineer in banking technology: more than four years of delivery at enterprise scale.',
      },
      {
        period: 'Studies',
        org: 'University of Silesia in Katowice',
        text: 'IT education with a focus on security.',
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
    sideTitle: 'After hours',
    side:
      'Just Bread, a Flutter app for home bread baking with step-by-step recipes, timers and a hydration calculator. Built with a UX designer friend and released on iOS and Android.',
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
