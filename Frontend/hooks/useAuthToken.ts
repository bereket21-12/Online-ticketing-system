import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

declare module 'next-auth' {
  interface Session {
    accessToken?: string
    idToken?: string
    refreshToken?: string
  }
}

const useAuthToken = () => {
  const { data: session } = useSession()
  const [token, setToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      setToken(session.accessToken as string)
      setRefreshToken(session.refreshToken as string)
    }
  }, [session])

  return { token, refreshToken }
}

export default useAuthToken