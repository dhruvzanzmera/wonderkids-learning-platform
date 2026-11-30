import { getSubject } from '../data/subjects'
import { getGame } from '../data/games'
import { getStory } from '../data/stories'
import { getActivity } from '../data/site'

/* Page-wise title + description for every route (applied in MainLayout). */

const SITE = 'WonderKids'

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
  },
  '/register': {
    title: 'Create a Free Account',
    description: 'Join WonderKids for free — pick your avatar, earn stars, save scores and unlock badges.',
  },
  '/forgot-password': {
    title: 'Reset Password',
    description: 'Reset your WonderKids password in three quick steps.',
  },
  '/dashboard': {
    title: 'My Dashboard',
    description: 'Your stars, level, badges, game scores and learning progress.',
  },
  '/profile': {
    title: 'Edit Profile',
    description: 'Customize your WonderKids avatar, profile details and password.',
  },
}

const NOT_FOUND = {
  title: 'Page Not Found',
  description: 'Oops! This page flew away. Head back to WonderKids for games, stories and lessons.',
}

function detailMeta(pathname) {
  const [, section, id] = pathname.split('/')
  if (!id) return null
  if (section === 'learn') {
    const s = getSubject(id)
    return s && { title: `${s.title} – Lessons & Quiz`, description: `${s.tagline}. Fun ${s.title} lessons for kids aged ${s.ages} with fun facts and a quiz.` }
  }
  if (section === 'games') {
    const g = getGame(id)
    return g && { title: `${g.title} – Kids Game`, description: `${g.short} A free ${g.skill.toLowerCase()} game for kids aged ${g.ages}.` }
  }
  if (section === 'stories') {
    const s = getStory(id)
    return s && { title: `${s.title} – Kids Story`, description: s.blurb }
  }
  if (section === 'activities') {
    const a = getActivity(id)
    return a && { title: `${a.title} – Kids Activity`, description: a.short }
  }
  return null
}

export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const meta = PAGES[path] ?? detailMeta(path) ?? NOT_FOUND
  return {
    title: meta === DEFAULT ? DEFAULT.title : `${meta.title} | ${SITE}`,
    description: meta.description,
  }
}
