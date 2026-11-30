import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { ToastProvider } from './context/ToastContext'
import { AuthProvider } from './context/AuthContext'
import { GuestRoute, ProtectedRoute } from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

/*
 * Home ships in the main bundle for the fastest first paint; every other
 * page is code-split and fetched on demand (MainLayout shows a loader).
 */
const Learn = lazy(() => import('./pages/Learn'))
const SubjectPage = lazy(() => import('./pages/SubjectPage'))
const Games = lazy(() => import('./pages/Games'))
const GamePage = lazy(() => import('./pages/GamePage'))
const Stories = lazy(() => import('./pages/Stories'))
const StoryPage = lazy(() => import('./pages/StoryPage'))
const Activities = lazy(() => import('./pages/Activities'))
const ActivityPage = lazy(() => import('./pages/ActivityPage'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Profile = lazy(() => import('./pages/Profile'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="learn" element={<Learn />} />
              <Route path="learn/:subjectId" element={<SubjectPage />} />
              <Route path="games" element={<Games />} />
              <Route path="games/:gameId" element={<GamePage />} />
              <Route path="stories" element={<Stories />} />
              <Route path="stories/:storyId" element={<StoryPage />} />
              <Route path="activities" element={<Activities />} />
              <Route path="activities/:activityId" element={<ActivityPage />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
              <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  )
}
