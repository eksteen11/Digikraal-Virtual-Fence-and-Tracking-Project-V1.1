"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import type { User } from "@/types"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: User["role"] | User["role"][]
  fallback?: React.ReactNode
}

export function ProtectedRoute({
  children,
  requiredRole,
  fallback,
}: ProtectedRouteProps) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
      )
    )
  }

  if (status === "unauthenticated") {
    return null
  }

  if (requiredRole && session?.user) {
    const userRole = session.user.role
    const allowedRoles = Array.isArray(requiredRole)
      ? requiredRole
      : [requiredRole]

    if (!allowedRoles.includes(userRole)) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground mb-4">
              You don&apos;t have permission to access this page.
            </p>
            <button
              onClick={() => router.push("/app")}
              className="text-primary hover:underline"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}


