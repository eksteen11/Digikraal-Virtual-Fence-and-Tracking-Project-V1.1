import "next-auth";
import { User } from "@/types";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: "farmer" | "admin" | "viewer";
      farmId?: string;
      farmName?: string;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    role: "farmer" | "admin" | "viewer";
    farmId?: string;
    farmName?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "farmer" | "admin" | "viewer";
    farmId?: string;
    farmName?: string;
  }
}


