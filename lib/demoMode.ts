/**
 * Demo Mode Utilities
 * Functions to manage demo mode state and data refresh
 * 
 * Provides utilities for:
 * - Managing demo mode state
 * - Auto-refreshing mock data
 * - Simulating real-time updates
 * - Demo mode configuration
 */

import { resetMockDataCache, getLivestockData, getAlertsData, getFenceEventsData, getPastureData } from './mockData';

export interface DemoModeState {
  enabled: boolean;
  autoRefresh: boolean;
  refreshInterval: number; // in milliseconds
  lastRefresh: string;
  simulationSpeed: number; // multiplier for time-based events (1.0 = normal, 2.0 = 2x faster)
}

let demoModeState: DemoModeState = {
  enabled: true,
  autoRefresh: true,
  refreshInterval: 30000, // 30 seconds
  lastRefresh: new Date().toISOString(),
  simulationSpeed: 1.0,
};

let refreshIntervalId: ReturnType<typeof setInterval> | null = null;

export function getDemoModeState(): DemoModeState {
  return { ...demoModeState };
}

export function setDemoModeState(state: Partial<DemoModeState>): DemoModeState {
  demoModeState = { ...demoModeState, ...state };
  
  // Restart interval if autoRefresh or interval changed
  if (state.autoRefresh !== undefined || state.refreshInterval !== undefined) {
    setupAutoRefresh();
  }
  
  return demoModeState;
}

export function refreshDemoData(): void {
  resetMockDataCache();
  // Force data regeneration by accessing getters
  getLivestockData();
  getAlertsData();
  getFenceEventsData();
  getPastureData();
  demoModeState.lastRefresh = new Date().toISOString();
}

export function enableAutoRefresh(interval: number = 30000): void {
  demoModeState.autoRefresh = true;
  demoModeState.refreshInterval = interval;
  setupAutoRefresh();
}

export function disableAutoRefresh(): void {
  demoModeState.autoRefresh = false;
  if (refreshIntervalId) {
    clearInterval(refreshIntervalId);
    refreshIntervalId = null;
  }
}

function setupAutoRefresh(): void {
  // Clear existing interval
  if (refreshIntervalId) {
    clearInterval(refreshIntervalId);
    refreshIntervalId = null;
  }
  
  // Setup new interval if autoRefresh is enabled
  if (demoModeState.autoRefresh && typeof window !== 'undefined') {
    refreshIntervalId = setInterval(() => {
      if (demoModeState.autoRefresh) {
        refreshDemoData();
      }
    }, demoModeState.refreshInterval);
  }
}

export function setSimulationSpeed(speed: number): void {
  demoModeState.simulationSpeed = Math.max(0.1, Math.min(10.0, speed)); // Clamp between 0.1x and 10x
}

export function enableDemoMode(): void {
  demoModeState.enabled = true;
  enableAutoRefresh();
}

export function disableDemoMode(): void {
  demoModeState.enabled = false;
  disableAutoRefresh();
}

// Initialize auto-refresh if in browser environment
if (typeof window !== 'undefined') {
  setupAutoRefresh();
}

// Cleanup on page unload
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    if (refreshIntervalId) {
      clearInterval(refreshIntervalId);
    }
  });
}

