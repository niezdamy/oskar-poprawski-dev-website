export default {
  meta: {
    title: 'Oskar Poprawski – DevOps Engineer for healthtech and medical startups',
    description:
      'DevOps engineer from Katowice, Poland, with 11+ years in IT, working with healthtech and medical startups. Google Cloud certified. Kubernetes, CI/CD, infrastructure as code, observability, PostHog and AI. Takes software projects end to end with AI tools such as Claude Code.',
  },
  nav: {
    medtech: 'Medtech',
    services: 'Services',
    experience: 'Experience',
    stack: 'Stack',
    contact: 'Contact',
    language: 'Language',
    main: 'Main navigation',
    skip: 'Skip to content',
    menu: 'Menu',
  },
  hero: {
    headline: 'Cloud infrastructure that ships, scales and stays up.',
    intro:
      "I'm Oskar Poprawski, an independent DevOps engineer from Katowice with 11+ years in IT, and I specialise in medical and healthtech startups. I design, automate and look after cloud infrastructure on Google Cloud, so your developers can spend their time on the product. I also take whole projects end to end, from architecture to production, building with AI tools such as Claude Code.",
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
        name: 'Projects end to end, with AI',
        text: 'I take a product from idea to production on my own: architecture, application code, infrastructure, deployment and monitoring. I build with Claude Code and other AI tools every day, so a small project moves at the pace of a team.',
      },
      {
        name: 'CI/CD and infrastructure as code',
        text: 'Pipelines that build, test and deploy every change the same way, and environments described in version-controlled code that is easy to recreate.',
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
      {
        name: 'Google Cloud Certified Professional Cloud DevOps Engineer',
        detail: 'Passed December 2024. Verify on Credly.',
        url: 'https://www.credly.com/badges/94f7bad6-7b33-4721-a388-5e7e08212770',
      },
      {
        name: 'Google Cloud skill badges',
        detail: '9 badges, 52 hands-on labs. See the Skills Boost profile.',
        url: 'https://www.cloudskillsboost.google/public_profiles/1bd9a13d-7de0-486e-9153-8fb0ddc03512',
      },
    ],
    awardsTitle: 'Recognition',
    awards: [
      {
        name: 'First place, with my team',
        detail: 'Hackathon Open Data 2019, organised by the Polish government and NASK',
      },
    ],
    talksTitle: 'Talks',
    talks: [
      { name: 'How developers can work better with the business', detail: 'CodeBB meetup, 2021' },
      { name: 'Cloud thinking: how the public cloud changes the way developers work', detail: 'MeeTech meetup, ING Tech Poland, Katowice, 2019' },
      { name: 'Voice interfaces', detail: 'Santa Cloud 5 charity meetup, Women in Technology Poland, 2019' },
    ],
    communityTitle: 'Teaching and community',
    community: [
      { name: 'Mentor at the HackOne hackathon', detail: 'On behalf of ING Tech Poland, 2019' },
      { name: 'Co-organiser of the Cloudyna conference', detail: 'With the Gruba.IT community, 2019' },
      { name: '.NET instructor, Corporate Readiness Certificate', detail: 'Developer’s Journey path for students, 2018 and 2019' },
      { name: 'Internal C# and .NET training', detail: 'Instructor at ING Tech Poland, 2018' },
    ],
  },
  stack: {
    title: 'Tools I work with',
    intro:
      'I started as a full-stack .NET developer, so I read your application code, not only your Terraform. I believe software is only good when you understand the business value behind it.',
    groupsLabel: 'Technologies by area',
    groups: [
      { name: 'Cloud', items: ['Google Cloud (main platform)', 'AWS', 'Azure'] },
      { name: 'Delivery', items: ['Terraform', 'Docker', 'Kubernetes', 'CI/CD pipelines'] },
      { name: 'Code', items: ['C# and .NET', 'TypeScript and JavaScript', 'Angular and Vue', 'Flutter'] },
      { name: 'Data', items: ['SQL Server', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB'] },
      { name: 'Product', items: ['PostHog', 'Figma'] },
      { name: 'AI', items: ['Claude Code', 'Claude', 'AI in CI/CD pipelines'] },
    ],
    githubTitle: 'Code in the open',
    githubText: 'Side projects, experiments and the tools I try out live on my GitHub.',
    githubLink: 'See my GitHub',
  },
  justBread: {
    title: 'Just Bread',
    intro:
      'I co-created Just Bread, a Flutter app that guides home bakers step by step through bread, sourdough and pizza, with timers and a hydration calculator. I built the app; a UX designer friend designed it. I went from zero mobile experience to an app live in the App Store and Google Play in six weeks. The app started as a hobby project and found an audience far beyond Poland.',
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
  common: {
    newTab: '(opens in a new tab)',
  },
  consent: {
    label: 'Analytics consent',
    text: 'I use PostHog and Google Analytics to see how visitors use this site. With your consent they set cookies. Without it, PostHog counts visits anonymously with no cookies, and Google Analytics doesn’t load.',
    accept: 'Accept cookies',
    decline: 'Decline cookies',
    settings: 'Change cookie settings',
  },
  footer: {
    nip: 'Tax ID (NIP)',
    regon: 'REGON',
    rights: 'All rights reserved.',
    profiles: 'Profiles',
  },
}
