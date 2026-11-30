import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { readJSON, writeJSON, hashPassword, uid, removeKey } from '../utils/storage'
import { ACHIEVEMENTS } from '../data/achievements'
import { useToast } from './ToastContext'

const AuthContext = createContext(null)

const emptyProgress = () => ({
  points: 0,
  games: {},
  lessons: {},
  quizzes: {},
  stories: [],
  activities: {},
  achievements: [],
  log: [],
})

function loadUsers() {
  return readJSON('users', {})
}

function normalize(user) {
  if (!user) return null
  return { ...user, progress: { ...emptyProgress(), ...(user.progress || {}) } }
}

export function AuthProvider({ children }) {
  const toast = useToast()
  const [users, setUsers] = useState(loadUsers)
  const [sessionId, setSessionId] = useState(() => readJSON('session', null))

  useEffect(() => {
    writeJSON('users', users)
  }, [users])

  useEffect(() => {
    if (sessionId) writeJSON('session', sessionId)
    else removeKey('session')
  }, [sessionId])

  const user = useMemo(() => normalize(sessionId ? users[sessionId] : null), [users, sessionId])

  const findByEmail = useCallback(
    (email) => Object.values(users).find((u) => u.email.toLowerCase() === email.trim().toLowerCase()),
    [users],
  )

  const register = useCallback(
    ({ name, email, password, ageGroup = '6-8', avatar = 'lion', avatarBg = 'from-amber-200 to-orange-300' }) => {
      if (findByEmail(email)) return { ok: false, error: 'An account with this email already exists.' }
      const id = uid()
      const salt = uid()
      const newUser = {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        salt,
        password: hashPassword(password, salt),
        ageGroup,
        avatar,
        avatarBg,
        bio: '',
        favoriteSubject: 'science',
        createdAt: new Date().toISOString(),
        progress: {
          ...emptyProgress(),
          points: 50,
          log: [{ id: uid(), type: 'welcome', text: 'Joined WonderKids – welcome gift!', points: 50, at: new Date().toISOString() }],
        },
      }
      setUsers((u) => ({ ...u, [id]: newUser }))
      setSessionId(id)
      return { ok: true, user: newUser }
    },
    [findByEmail],
  )

  const login = useCallback(
    (email, password) => {
      const found = findByEmail(email)
      if (!found) return { ok: false, error: 'We could not find an account with that email.' }
      if (found.password !== hashPassword(password, found.salt)) return { ok: false, error: 'Oops! That password is not right.' }
      setSessionId(found.id)
      return { ok: true, user: found }
    },
    [findByEmail],
  )

  const loginDemo = useCallback(() => {
    const existing = findByEmail('demo@wonderkids.fun')
    if (existing) {
      setSessionId(existing.id)
      return { ok: true, user: existing }
    }
    return register({ name: 'Demo Explorer', email: 'demo@wonderkids.fun', password: 'wonder123', avatar: 'owl', avatarBg: 'from-violet-200 to-indigo-300' })
  }, [findByEmail, register])

  const logout = useCallback(() => setSessionId(null), [])

  const updateUser = useCallback(
    (patch) => {
      if (!sessionId) return
      setUsers((u) => ({ ...u, [sessionId]: { ...u[sessionId], ...patch } }))
    },
    [sessionId],
  )

  const updateProfile = useCallback(
    (patch) => {
      if (patch.email) {
        const other = findByEmail(patch.email)
        if (other && other.id !== sessionId) return { ok: false, error: 'That email is used by another account.' }
        patch = { ...patch, email: patch.email.trim().toLowerCase() }
      }
      updateUser(patch)
      return { ok: true }
    },
    [findByEmail, sessionId, updateUser],
  )

  const changePassword = useCallback(
    (current, next) => {
      const raw = users[sessionId]
      if (!raw) return { ok: false, error: 'Please log in again.' }
      if (raw.password !== hashPassword(current, raw.salt)) return { ok: false, error: 'Your current password is not correct.' }
      const salt = uid()
      updateUser({ salt, password: hashPassword(next, salt) })
      return { ok: true }
    },
    [users, sessionId, updateUser],
  )

  const resetPassword = useCallback(
    (email, next) => {
      const found = findByEmail(email)
      if (!found) return { ok: false, error: 'No account found with that email.' }
      const salt = uid()
      setUsers((u) => ({ ...u, [found.id]: { ...u[found.id], salt, password: hashPassword(next, salt) } }))
      return { ok: true }
    },
    [findByEmail],
  )

  /* Applies a progress change, awards stars, logs it and unlocks achievements. */
  const applyProgress = useCallback(
    (mutate, { text, type, points = 0 }) => {
      if (!user) return null
      const prev = user.progress
      const next = mutate(structuredClone(prev))
      next.points = (next.points || 0) + points
      next.log = [{ id: uid(), type, text, points, at: new Date().toISOString() }, ...(next.log || [])].slice(0, 30)
      const unlocked = ACHIEVEMENTS.filter((a) => !next.achievements.includes(a.id) && a.test(next))
      if (unlocked.length) {
        next.achievements = [...next.achievements, ...unlocked.map((a) => a.id)]
        unlocked.forEach((a, i) => setTimeout(() => toast.achievement(`Badge unlocked: ${a.title}!`, a.description), 600 + i * 900))
      }
      setUsers((u) => ({ ...u, [user.id]: { ...u[user.id], progress: next } }))
      return { next, unlocked }
    },
    [user, toast],
  )

  const recordGame = useCallback(
    (gameId, score, title) => {
      if (!user) return { saved: false }
      const prevBest = user.progress.games[gameId]?.best ?? 0
      const earned = Math.max(5, Math.round(score / 10))
      applyProgress(
        (p) => {
          const g = p.games[gameId] || { best: 0, plays: 0 }
          p.games[gameId] = { best: Math.max(g.best, score), plays: g.plays + 1, last: score, at: new Date().toISOString() }
          return p
        },
        { type: 'game', text: `Played ${title} – scored ${score}`, points: earned },
      )
      return { saved: true, earned, isNewBest: score > prevBest, best: Math.max(prevBest, score) }
    },
    [user, applyProgress],
  )

  const completeLesson = useCallback(
    (subjectId, lessonId, title) => {
      if (!user) return { saved: false }
      const done = user.progress.lessons[subjectId] || []
      if (done.includes(lessonId)) return { saved: true, already: true }
      applyProgress(
        (p) => {
          p.lessons[subjectId] = [...(p.lessons[subjectId] || []), lessonId]
          return p
        },
        { type: 'lesson', text: `Finished lesson: ${title}`, points: 20 },
      )
      return { saved: true, earned: 20 }
    },
    [user, applyProgress],
  )

  const recordQuiz = useCallback(
    (quizId, correct, total, title) => {
      if (!user) return { saved: false }
      const earned = correct * 10
      applyProgress(
        (p) => {
          const q = p.quizzes[quizId] || { best: 0, total }
          p.quizzes[quizId] = { best: Math.max(q.best, correct), total, attempts: (q.attempts || 0) + 1 }
          return p
        },
        { type: 'quiz', text: `${title} quiz – ${correct}/${total} correct`, points: earned },
      )
      return { saved: true, earned }
    },
    [user, applyProgress],
  )

  const markStoryRead = useCallback(
    (storyId, title) => {
      if (!user) return { saved: false }
      if (user.progress.stories.includes(storyId)) return { saved: true, already: true }
      applyProgress(
        (p) => {
          p.stories = [...p.stories, storyId]
          return p
        },
        { type: 'story', text: `Read the story “${title}”`, points: 15 },
      )
      return { saved: true, earned: 15 }
    },
    [user, applyProgress],
  )

  const completeActivity = useCallback(
    (activityId, title) => {
      if (!user) return { saved: false }
      applyProgress(
        (p) => {
          p.activities[activityId] = (p.activities[activityId] || 0) + 1
          return p
        },
        { type: 'activity', text: `Completed activity: ${title}`, points: 10 },
      )
      return { saved: true, earned: 10 }
    },
    [user, applyProgress],
  )

  const resetProgress = useCallback(() => {
    updateUser({ progress: emptyProgress() })
  }, [updateUser])

  const deleteAccount = useCallback(() => {
    if (!sessionId) return
    const id = sessionId
    setSessionId(null)
    setUsers((u) => {
      const copy = { ...u }
      delete copy[id]
      return copy
    })
  }, [sessionId])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      register,
      login,
      loginDemo,
      logout,
      updateProfile,
      changePassword,
      resetPassword,
      findByEmail,
      recordGame,
      completeLesson,
      recordQuiz,
      markStoryRead,
      completeActivity,
      resetProgress,
      deleteAccount,
    }),
    [user, register, login, loginDemo, logout, updateProfile, changePassword, resetPassword, findByEmail, recordGame, completeLesson, recordQuiz, markStoryRead, completeActivity, resetProgress, deleteAccount],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
