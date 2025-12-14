// Authentication utilities
import type { User } from "@/types"
import bcrypt from "bcryptjs"

// Mock user storage (replace with database in production)
const users: User[] = []

export const authConfig = {
  // NextAuth configuration will be added here
}

export async function createUser(
  email: string,
  password: string,
  name: string
): Promise<User | null> {
  // Check if user already exists
  if (users.find((u) => u.email === email)) {
    return null
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create user
  const user: User = {
    id: `user_${Date.now()}`,
    email,
    name,
    role: "farmer",
    createdAt: new Date(),
  }

  users.push(user)
  return user
}

export async function verifyPassword(
  email: string,
  password: string
): Promise<User | null> {
  // In production, fetch from database
  const user = users.find((u) => u.email === email)
  if (!user) {
    return null
  }

  // In production, verify against hashed password in database
  // For now, return user if found (demo mode)
  return user
}

// Re-export authOptions from auth-config for convenience
export { authOptions } from "./auth-config"


