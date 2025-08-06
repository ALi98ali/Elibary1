import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export type RegistrationStatus = 'idle' | 'registering' | 'success' | 'error'

interface UseRegistrationFlowReturn {
  status: RegistrationStatus
  error: string | null
  setStatus: (status: RegistrationStatus) => void
  setError: (error: string | null) => void
  handleRegistrationSuccess: () => void
  clearRegistrationState: () => void
  isVerificationView: boolean
}

export function useRegistrationFlow(): UseRegistrationFlowReturn {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [status, setStatus] = useState<RegistrationStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  // Check URL for registration status on mount
  useEffect(() => {
    const urlStatus = searchParams.get('status')
    if (urlStatus === 'success') {
      setStatus('success')
    }
  }, [searchParams])

  const handleRegistrationSuccess = useCallback(() => {
    setStatus('success')
    setError(null)
    // Update URL to reflect the state
    router.replace('/register?status=success', { scroll: false })
  }, [router])

  const clearRegistrationState = useCallback(() => {
    setStatus('idle')
    setError(null)
    router.replace('/register', { scroll: false })
  }, [router])

  const isVerificationView = status === 'success' || searchParams.get('status') === 'success'

  return {
    status,
    error,
    setStatus,
    setError,
    handleRegistrationSuccess,
    clearRegistrationState,
    isVerificationView
  }
} 