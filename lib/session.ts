import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { User } from "@/types";

export interface SessionUser extends User {
  id: string;
  email: string;
  name: string;
  role: "farmer" | "admin" | "viewer";
  farmId?: string;
  farmName?: string;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  return {
    id: (session.user as any).id || "",
    email: session.user.email || "",
    name: session.user.name || "",
    role: (session.user as any).role || "viewer",
    farmId: (session.user as any).farmId,
    farmName: (session.user as any).farmName,
  };
}

export async function requireAuth(): Promise<SessionUser> {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error("Unauthorized");
  }
  
  return user;
}

export async function requireRole(allowedRoles: ("farmer" | "admin" | "viewer")[]): Promise<SessionUser> {
  const user = await requireAuth();
  
  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden: Insufficient permissions");
  }
  
  return user;
}

