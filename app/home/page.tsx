"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"
import { signOut } from "@/lib/auth"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/sign-in")
      } else {
        setUser(user)
      }
      setLoading(false)
    }
    
    checkUser()
  }, [router])

  const handleLogout = async () => {
    await signOut()
    router.push("/sign-in")
  }

  if (loading) {
    return <div className="flex h-screen w-full items-center justify-center">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-6 p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Welcome</h1>
        <p className="mt-2 text-muted-foreground">{user.email}</p>
      </div>
      <Button onClick={handleLogout} variant="destructive">
        Logout
      </Button>
    </div>
  )
}
