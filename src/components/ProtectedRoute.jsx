import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/*
 * React Router applies navigations as transitions, so an auth change made in
 * the same click (log in / log out + navigate) renders before the URL changes.
 * The guards therefore only redirect based on the auth state the visitor
 * *arrived* with; changes made while on the page are handled by the page's
 * own navigation (with a safe fallback).
 */

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const [arrivedAuthed] = useState(isAuthenticated)
  if (!isAuthenticated) {
    // Logged out while on this page (logout / delete account) → home.
    if (arrivedAuthed) return <Navigate to="/" replace />
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return children
}

export function GuestRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const [arrivedAuthed] = useState(isAuthenticated)
  // Already logged in when opening /login or /register → dashboard.
  // Logged in *on* this page → let the form navigate to where the user was going.
  if (isAuthenticated && arrivedAuthed) return <Navigate to="/dashboard" replace />
  return children
}
