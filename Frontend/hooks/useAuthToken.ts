import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

declare module 'next-auth' {
  interface Session {
    accessToken?: string
    idToken?: string
  }
}

const useAuthToken = () => {
  const { data: session } = useSession()
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      setToken(session.accessToken as string)
    }
  }, [session])

  return token
}

export default useAuthToken
