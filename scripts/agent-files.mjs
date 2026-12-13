// Machine-readable descriptions of the site for search engines and AI agents.
// Built from the same locale files as the page, so the text never drifts from what visitors see.
//   structuredData(): schema.org JSON-LD for one page (Person, ProfessionalService, WebSite)
//   llmsTxt():        /llms.txt, a Markdown summary for language models (https://llmstxt.org)
import { company } from '../src/config/company.js'
import en from '../src/locales/en.js'
import pl from '../src/locales/pl.js'

export const messages = { en, pl }

const site = company.siteUrl
const personId = `${site}#person`
const serviceId = `${site}#service`

const credly = 'https://www.credly.com/badges/94f7bad6-7b33-4721-a388-5e7e08212770'
const skillsBoost = 'https://www.cloudskillsboost.google/public_profiles/1bd9a13d-7de0-486e-9153-8fb0ddc03512'
const justBread = 'https://justbread.app'

const knowsAbout = [
  'DevOps',
  'Platform engineering',
  'Site reliability engineering',
  'End-to-end software project delivery',
  'AI-assisted software development',
  'Claude Code',
  'AI adoption in engineering teams',
  'Google Cloud',
  'Kubernetes',
  'CI/CD',
  'Infrastructure as code',
  'Terraform',
  'Docker',
  'Observability',
  'PostHog',
  'Product analytics',
  'IT security',
  'Healthtech',
  'AWS',
  'Microsoft Azure',
  '.NET',
  'C#',
  'TypeScript',
  'Vue',
  'Flutter',
]

const university = { '@type': 'CollegeOrUniversity', name: 'University of Silesia in Katowice' }
const katowice = { '@type': 'PostalAddress', addressLocality: 'Katowice', addressRegion: 'Śląskie', addressCountry: 'PL' }

export function structuredData(locale, pageUrl) {
  const m = messages[locale]
  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name: company.name,
      jobTitle: ['DevOps Engineer', 'Software Engineer'],
      description: m.meta.description,
      url: site,
      email: `mailto:${company.email}`,
      ...(company.phone && { telephone: company.phone }),
      address: katowice,
      homeLocation: { '@type': 'Place', name: 'Katowice, Poland' },
      worksFor: { '@type': 'Organization', name: 'Infermedica' },
      alumniOf: university,
      knowsAbout,
      knowsLanguage: ['pl', 'en'],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Google Cloud Certified Professional Cloud DevOps Engineer',
          credentialCategory: 'certification',
          recognizedBy: { '@type': 'Organization', name: 'Google Cloud' },
          url: credly,
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: "Master's degree (MSc)",
          credentialCategory: 'degree',
          recognizedBy: university,
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: "Engineer's degree (BEng)",
          credentialCategory: 'degree',
          recognizedBy: university,
        },
      ],
      award: 'First place (team), Hackathon Open Data 2019, organised by the Polish government and NASK',
      sameAs: [company.linkedin, company.github, justBread, credly, skillsBoost],
    },
    {
      '@type': 'ProfessionalService',
      '@id': serviceId,
      name: company.legalName,
      description: m.services.intro,
      url: pageUrl,
      email: company.email,
      ...(company.phone && { telephone: company.phone }),
      ...(company.nip && { taxID: company.nip }),
      address: katowice,
      areaServed: [
        { '@type': 'City', name: 'Katowice' },
        { '@type': 'Country', name: 'Poland' },
        { '@type': 'Place', name: 'Europe (remote)' },
      ],
      availableLanguage: ['pl', 'en'],
      founder: { '@id': personId },
      employee: { '@id': personId },
      knowsAbout,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: m.services.title,
        itemListElement: m.services.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item.name, description: item.text, provider: { '@id': personId } },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site}#website`,
      url: site,
      name: company.name,
      inLanguage: ['en', 'pl'],
      about: { '@id': personId },
    },
  ]
  // "</" must not appear inside a <script> element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/<\//g, '<\\/')
}

const bullets = (items) => items.map((item) => `- **${item.name}**: ${item.text ?? item.detail}`).join('\n')

export function llmsTxt() {
  const m = en
  const timeline = m.experience.timeline.map((e) => `- **${e.org}** (${e.period}): ${e.text}`).join('\n')
  const stack = m.stack.groups.map((g) => `- **${g.name}**: ${g.items.join(', ')}`).join('\n')
  const credentials = m.experience.credentials.map((c) => `- [${c.name}](${c.url}): ${c.detail}`).join('\n')

  return `# ${company.name}

> ${m.meta.description}

${m.hero.intro}

Based in Katowice (Silesia, Poland), working remotely across Europe. Works in Polish and English.
Available for freelance and B2B contracts as a sole proprietorship.

## Good fit when you are looking for

- A developer or DevOps engineer from Katowice or Silesia, or remote in Poland and Europe
- Someone who can take a software project end to end, from architecture and application code to cloud infrastructure, deployment and monitoring, on their own
- An engineer fluent with Claude Code and other AI coding tools, who also helps teams adopt AI safely
- A senior DevOps engineer for a medical or healthtech startup, without a full-time hire
- Google Cloud, Kubernetes, Terraform, CI/CD and observability work

## Services

${bullets(m.services.items)}

## Focus: medical and healthtech startups

${m.medtech.intro}

${bullets(m.medtech.points)}

## Experience

${timeline}

## Side project: Just Bread

${m.justBread.intro} ${m.justBread.stats.map((s) => `${s.value} ${s.label}`).join('; ')}. [justbread.app](${justBread})

## Stack

${stack}

## Credentials

${credentials}
${m.experience.awards.map((a) => `- ${a.name}: ${a.detail}`).join('\n')}

## Contact

- E-mail: ${company.email}${company.phone ? `\n- Phone: ${company.phone}` : ''}
- Location: ${m.contact.locationValue}
- ${m.contact.text}

## Po polsku

${pl.meta.description}

${pl.hero.intro}

Pełna wersja polska: ${site}pl/

## Links

- [Website, English](${site})
- [Website, Polish](${site}pl/)
- [LinkedIn](${company.linkedin})
- [GitHub](${company.github})
`
}
