/**
 * Authentication helper functions for client-side use
 */

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth-config"
import type { User } from "@/types"

export async function getCurrentUser(): Promise<User | null> {
  try {
    const session = await getServerSession(authOptions)
    return session?.user || null
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Unauthorized")
  }
  return user
}

export function hasRole(user: User | null, role: User["role"]): boolean {
  if (!user) return false
  return user.role === role
}

export function hasAnyRole(
  user: User | null,
  roles: User["role"][]
): boolean {
  if (!user) return false
  return roles.includes(user.role)
}

export function isAdmin(user: User | null): boolean {
  return hasRole(user, "admin")
}

export function isFarmer(user: User | null): boolean {
  return hasRole(user, "farmer")
}

export function canManageLivestock(user: User | null): boolean {
  return hasAnyRole(user, ["admin", "farmer"])
}

export function canViewAnalytics(user: User | null): boolean {
  return hasAnyRole(user, ["admin", "farmer", "viewer"])
}

