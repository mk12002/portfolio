import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  fallbackProfile,
  fallbackResume,
  fallbackProjects,
  fallbackExperiences,
  fallbackCertificates,
  fallbackEvents,
  fallbackPublications,
  fallbackContactInfo,
  fallbackReads,
  fallbackPosts,
} from '../data/fallbackData'

// The backend is optional; the bundled JSON is the real data source.
// - Dev: talk to VITE_API_URL or the local Spring Boot server.
// - Production: use the bundled data with NO network request, unless the
//   backend is explicitly enabled with VITE_USE_API=true. If you enable it,
//   add the API origin to connect-src in vercel.json's CSP, otherwise every
//   request is CSP-blocked and logs a console error.
const API_URL = import.meta.env.DEV
  ? import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
  : import.meta.env.VITE_USE_API === 'true'
    ? import.meta.env.VITE_API_URL || ''
    : ''

const api = API_URL
  ? axios.create({
      baseURL: API_URL,
      headers: { 'Content-Type': 'application/json' },
      timeout: 5000, // fall back to static data if exceeded
    })
  : null

/**
 * Generic hook: tries the API when one is configured, otherwise (or on
 * error/timeout) serves the bundled data. The site always renders.
 */
function useApiWithFallback(endpoint, fallbackData) {
  const [data, setData] = useState(api ? null : fallbackData)
  const [loading, setLoading] = useState(!!api)
  const [error] = useState(null)

  useEffect(() => {
    if (!api) return
    api.get(endpoint)
      .then(res => setData(res.data))
      .catch(() => {
        // Silently fall back — no console errors for recruiters
        setData(fallbackData)
      })
      .finally(() => setLoading(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, error }
}

export function useProfile() {
  return useApiWithFallback('/profile', fallbackProfile)
}

export function useResume() {
  return useApiWithFallback('/resume', fallbackResume)
}

export function useProjects() {
  return useApiWithFallback('/projects', fallbackProjects)
}

export function useExperiences() {
  return useApiWithFallback('/experiences', fallbackExperiences)
}

export function useCertificates() {
  return useApiWithFallback('/certificates', fallbackCertificates)
}

export function useEvents() {
  return useApiWithFallback('/events', fallbackEvents)
}

export function usePublications() {
  return useApiWithFallback('/publications', fallbackPublications)
}

export function useContactInfo() {
  return useApiWithFallback('/contact-info', fallbackContactInfo)
}

export function useReads() {
  return useApiWithFallback('/reads', fallbackReads)
}

export function usePosts() {
  return useApiWithFallback('/posts', fallbackPosts)
}
