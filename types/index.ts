// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "farmer" | "viewer";
  farmId?: string;
  createdAt: Date;
}

export interface Session {
  user: User;
  expires: string;
}

// Livestock Types
export interface Animal {
  id: string;
  name: string;
  tagId: string;
  species: "cattle" | "sheep" | "goat" | "other";
  breed?: string;
  gender: "male" | "female";
  birthDate?: Date;
  location: {
    lat: number;
    lng: number;
    timestamp: Date;
  };
  health: {
    status: "healthy" | "warning" | "critical";
    lastCheck: Date;
    temperature?: number;
    heartRate?: number;
    activity?: number;
  };
  collar: {
    id: string;
    batteryLevel: number;
    signalStrength: number;
    lastUpdate: Date;
  };
}

// Type alias for backward compatibility
export type Livestock = Animal;

// Virtual Fencing Types
export interface FenceZone {
  id: string;
  name: string;
  type: "pasture" | "exclusion" | "custom";
  boundaries: {
    lat: number;
    lng: number;
  }[];
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface FenceEvent {
  id: string;
  animalId: string;
  zoneId: string;
  type: "breach" | "return" | "shift" | "warning";
  timestamp: Date;
  location: {
    lat: number;
    lng: number;
  };
  severity: "low" | "medium" | "high";
  resolved: boolean;
}

// Alert Types
export interface Alert {
  id: string;
  type: "theft" | "health" | "fence" | "system" | "other";
  severity: "info" | "warning" | "critical";
  title: string;
  message: string;
  animalId?: string;
  zoneId?: string;
  timestamp: Date;
  read: boolean;
  resolved: boolean;
}

// Analytics Types
export interface PastureUtilization {
  zoneId: string;
  zoneName: string;
  utilization: number; // percentage
  animalCount: number;
  period: {
    start: Date;
    end: Date;
  };
}

export interface HealthTrend {
  animalId: string;
  metric: "temperature" | "heartRate" | "activity";
  values: {
    timestamp: Date;
    value: number;
  }[];
}

export interface MovementPattern {
  animalId: string;
  path: {
    lat: number;
    lng: number;
    timestamp: Date;
  }[];
  distance: number; // in meters
  period: {
    start: Date;
    end: Date;
  };
}

// Hardware Types
export interface Collar {
  id: string;
  serialNumber: string;
  animalId?: string;
  batteryLevel: number;
  signalStrength: number;
  firmwareVersion: string;
  lastUpdate: Date;
  status: "active" | "inactive" | "maintenance";
}

export interface Gateway {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  signalRange: number;
  connectedCollars: number;
  status: "online" | "offline" | "maintenance";
  lastUpdate: Date;
}

export interface FenceNode {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  batteryLevel: number;
  signalStrength: number;
  status: "active" | "inactive" | "maintenance";
  lastUpdate: Date;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Dashboard Types
export interface DashboardStats {
  totalAnimals: number;
  activeAlerts: number;
  systemUptime: number; // percentage
  activeFenceZones: number;
  recentEvents: number; // last 24 hours
}


