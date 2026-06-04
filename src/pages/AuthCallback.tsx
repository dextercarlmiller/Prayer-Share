import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { PageLoader } from '../components/LoadingSpinner'

export function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const hasCode = new URLSearchParams(window.location.search).has('code')

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        navigate('/my-list', { replace: true })
      } else if (event === 'INITIAL_SESSION') {
        if (session) {
          navigate('/my-list', { replace: true })
        } else if (!hasCode) {
          // No code in URL and no existing session — nothing to exchange
          navigate('/login', { replace: true })
        }
        // If there IS a code, stay on the loader and wait for SIGNED_IN
        // (the PKCE exchange fires asynchronously after INITIAL_SESSION)
      }
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  return <PageLoader />
}
