import { getSubject } from '../data/subjects'
import { getGame } from '../data/games'
import { getStory } from '../data/stories'
import { FAQS, getActivity } from '../data/site'

/* Page-wise title, meta description, canonical URL, robots, Open Graph and JSON-LD. */

const SITE = 'WonderKids'
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://wonderkids.fun').replace(/\/$/, '')

const DEFAULT = {
  title: 'WonderKids – Play, Learn & Explore! | Learning Games & Stories for Kids',
  description:
    'WonderKids is a safe, ad-free learning world for kids aged 3–12 with fun educational games, read-aloud stories, bite-size lessons and creative activities.',
}

const PAGES = {
  '/': DEFAULT,
  '/learn': {
    title: 'Learn – Fun Lessons for Kids',
    description: 'Bite-size lessons in Maths, Science, English, Animals, Geography and General Knowledge — each with fun facts and a quiz.',
  },
  '/games': {
    title: 'Games – Free Educational Games for Kids',
    description: 'Play Memory Match, Number Quiz, Word Guessing, Rock Paper Scissors, Color Matching and Jigsaw Puzzle. Save scores and earn stars.',
  },
  '/stories': {
    title: 'Stories – Read-Aloud Picture Books for Kids',
    description: 'Illustrated adventure, friendship, bedtime and science stories with read-aloud narration and a gentle lesson in every tale.',
  },
  '/activities': {
    title: 'Activities – Drawing, Coloring, Music & Puzzles',
    description: 'Creative activities for kids: drawing studio, coloring book, brainy quiz, sliding puzzle, story maker and rainbow xylophone.',
  },
  '/about': {
    title: 'About Us',
    description: 'Learn about WonderKids — our mission, vision and the WonderPals who make learning fun for kids aged 3–12.',
  },
  '/contact': {
    title: 'Contact Us',
    description: 'Questions, ideas or feedback? Get in touch with the WonderKids team by email, phone or our contact form.',
  },
  '/login': {
    title: 'Log In',
    description: 'Log in to WonderKids to collect stars, save game scores and track your learning progress.',
    noindex: true,
  },
  '/register': {
    title: 'Create a Free Account',
    description: 'Join WonderKids for free — pick your avatar, earn stars, save scores and unlock badges.',
    noindex: true,
  },
  '/forgot-password': {
    title: 'Reset Password',
    description: 'Reset your WonderKids password in three quick steps.',
    noindex: true,
  },
  '/dashboard': {
    title: 'My Dashboard',
    description: 'Your stars, level, badges, game scores and learning progress.',
    noindex: true,
  },
  '/profile': {
    title: 'Edit Profile',
    description: 'Customize your WonderKids avatar, profile details and password.',
    noindex: true,
  },
}

const NOT_FOUND = {
  title: 'Page Not Found',
  description: 'Oops! This page flew away. Head back to WonderKids for games, stories and lessons.',
  noindex: true,
}

function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}

function detailMeta(pathname) {
  const [, section, id] = pathname.split('/')
  if (!id) return null
  if (section === 'learn') {
    const s = getSubject(id)
    if (!s) return null
    return {
      title: `${s.title} – Lessons & Quiz`,
      description: `${s.tagline}. Fun ${s.title} lessons for kids aged ${s.ages} with fun facts and a quiz.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs([['Home', '/'], ['Learn', '/learn'], [s.title, pathname]]),
          {
            '@type': 'Course',
            name: `${s.title} for Kids`,
            description: s.tagline,
            provider: { '@type': 'EducationalOrganization', name: SITE, url: SITE_URL },
            isAccessibleForFree: true,
          },
        ],
      },
    }
  }
  if (section === 'games') {
    const g = getGame(id)
    if (!g) return null
    return {
      title: `${g.title} – Kids Game`,
      description: `${g.short} A free ${g.skill.toLowerCase()} game for kids aged ${g.ages}.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs([['Home', '/'], ['Games', '/games'], [g.title, pathname]]),
          {
            '@type': 'VideoGame',
            name: g.title,
            description: g.short,
            genre: g.skill,
            gamePlatform: 'Web Browser',
            isAccessibleForFree: true,
          },
        ],
      },
    }
  }
  if (section === 'stories') {
    const s = getStory(id)
    if (!s) return null
    return {
      title: `${s.title} – Kids Story`,
      description: s.blurb,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs([['Home', '/'], ['Stories', '/stories'], [s.title, pathname]]),
          {
            '@type': 'Book',
            name: s.title,
            description: s.blurb,
            genre: s.category,
            isAccessibleForFree: true,
            inLanguage: 'en',
          },
        ],
      },
    }
  }
  if (section === 'activities') {
    const a = getActivity(id)
    if (!a) return null
    return {
      title: `${a.title} – Kids Activity`,
      description: a.short,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs([['Home', '/'], ['Activities', '/activities'], [a.title, pathname]]),
          {
            '@type': 'LearningResource',
            name: a.title,
            description: a.short,
            learningResourceType: a.type,
            isAccessibleForFree: true,
          },
        ],
      },
    }
  }
  return null
}

function sectionJsonLd(path) {
  if (path === '/contact') {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }
  }
  const labels = { '/learn': 'Learn', '/games': 'Games', '/stories': 'Stories', '/activities': 'Activities', '/about': 'About' }
  if (labels[path]) {
    return {
      '@context': 'https://schema.org',
      '@graph': [breadcrumbs([['Home', '/'], [labels[path], path]])],
    }
  }
  return null
}

export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const meta = PAGES[path] ?? detailMeta(path) ?? NOT_FOUND
  const title = meta === DEFAULT ? DEFAULT.title : `${meta.title} | ${SITE}`
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`
  return {
    title,
    description: meta.description,
    robots: meta.noindex ? 'noindex, nofollow' : 'index, follow',
    canonical,
    ogType: meta.ogType || 'website',
    jsonLd: meta.jsonLd ?? sectionJsonLd(path),
  }
}

export function applyPageMeta(pathname) {
  const meta = getPageMeta(pathname)
  document.title = meta.title

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }

  setMeta('meta[name="description"]', 'content', meta.description)
  setMeta('meta[name="robots"]', 'content', meta.robots)
  setMeta('link[rel="canonical"]', 'href', meta.canonical)
  setMeta('meta[property="og:title"]', 'content', meta.title)
  setMeta('meta[property="og:description"]', 'content', meta.description)
  setMeta('meta[property="og:url"]', 'content', meta.canonical)
  setMeta('meta[property="og:type"]', 'content', meta.ogType)
  setMeta('meta[name="twitter:title"]', 'content', meta.title)
  setMeta('meta[name="twitter:description"]', 'content', meta.description)

  let ld = document.getElementById('wk-route-ld')
  if (meta.jsonLd) {
    if (!ld) {
      ld = document.createElement('script')
      ld.id = 'wk-route-ld'
      ld.type = 'application/ld+json'
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify(meta.jsonLd)
  } else if (ld) {
    ld.remove()
  }
}
