/**
 * Mock Data for Digikraal Livestock Intelligence Platform
 * Realistic South African farm data with live timestamps and patterns
 * 
 * Features:
 * - Realistic South African farm locations and names
 * - ZAR currency formatting
 * - Time-based activity patterns
 * - Realistic health metrics and alerts
 * - Live-feeling data with recent timestamps
 */

// Types
export interface Livestock {
  id: string;
  name: string;
  tagId: string;
  breed: string;
  age: number; // in months
  gender: 'bull' | 'cow' | 'heifer' | 'steer' | 'calf';
  weight: number; // in kg
  healthStatus: 'healthy' | 'monitoring' | 'alert' | 'critical';
  location: {
    lat: number;
    lng: number;
    timestamp: string;
  };
  lastMovement: string;
  batteryLevel: number; // collar battery percentage
  temperature: number; // body temperature in Celsius
  activityLevel: 'low' | 'normal' | 'high';
  pastureZone: string;
  farmId: string;
  farmName: string;
}

export interface Alert {
  id: string;
  type: 'theft' | 'health' | 'fence_breach' | 'battery_low' | 'movement_anomaly' | 'pasture_utilization';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  location?: {
    lat: number;
    lng: number;
  };
  livestockId?: string;
  livestockName?: string;
  status: 'active' | 'acknowledged' | 'resolved';
  farmId: string;
  farmName: string;
}

export interface FenceEvent {
  id: string;
  type: 'breach' | 'return' | 'near_breach' | 'zone_entry' | 'zone_exit' | 'fence_shift';
  livestockId: string;
  livestockName: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
  };
  fenceZone: string;
  severity: 'low' | 'medium' | 'high';
  duration?: number; // in minutes, for breach events
  farmId: string;
  farmName: string;
}

export interface PastureUtilization {
  id: string;
  zoneId: string;
  zoneName: string;
  farmId: string;
  farmName: string;
  utilization: number; // percentage 0-100
  livestockCount: number;
  area: number; // hectares
  grassHeight: number; // cm
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  lastUpdated: string;
  coordinates: {
    lat: number;
    lng: number;
  }[];
}

// South African farm names
const FARM_NAMES = [
  'Klein Karoo Ranch',
  'Highveld Cattle Co.',
  'Bushveld Farms',
  'Drakensberg Livestock',
  'Karoo Plains Estate',
  'Winelands Grazing',
  'Swartland Pastures',
  'Free State Ranch',
  'Limpopo Valley Farm',
  'Eastern Cape Herd',
];

// South African locations (realistic coordinates)
const FARM_LOCATIONS = [
  { name: 'Klein Karoo Ranch', lat: -33.9249, lng: 22.4612, region: 'Western Cape' },
  { name: 'Highveld Cattle Co.', lat: -26.2041, lng: 28.0473, region: 'Gauteng' },
  { name: 'Bushveld Farms', lat: -25.7479, lng: 28.2293, region: 'Gauteng' },
  { name: 'Drakensberg Livestock', lat: -29.3833, lng: 29.5167, region: 'KwaZulu-Natal' },
  { name: 'Karoo Plains Estate', lat: -32.2969, lng: 22.5695, region: 'Western Cape' },
  { name: 'Winelands Grazing', lat: -33.9321, lng: 18.8602, region: 'Western Cape' },
  { name: 'Swartland Pastures', lat: -33.4258, lng: 18.4232, region: 'Western Cape' },
  { name: 'Free State Ranch', lat: -29.0852, lng: 26.1596, region: 'Free State' },
  { name: 'Limpopo Valley Farm', lat: -23.9045, lng: 29.4689, region: 'Limpopo' },
  { name: 'Eastern Cape Herd', lat: -33.0292, lng: 27.8546, region: 'Eastern Cape' },
];

// Cattle breeds common in South Africa
const BREEDS = [
  'Afrikaner',
  'Bonsmara',
  'Nguni',
  'Drakensberger',
  'Brahman',
  'Angus',
  'Hereford',
  'Simmental',
  'Charolais',
  'Limousin',
];

// Common cattle names (South African names)
const CATTLE_NAMES = [
  'Thabo', 'Nomsa', 'Jabu', 'Lindiwe', 'Sipho', 'Zanele', 'Mandla', 'Ntombi',
  'Kgosi', 'Puleng', 'Mpho', 'Thuli', 'Bongani', 'Nthabiseng', 'Tshepo', 'Lerato',
  'Kabelo', 'Refilwe', 'Tumi', 'Karabo', 'Lebo', 'Dumisani', 'Naledi', 'Kagiso',
  'Amahle', 'Sibusiso', 'Nolwazi', 'Mthunzi', 'Zinhle', 'Sizwe',
  'Mpho', 'Thando', 'Lwandle', 'Zola', 'Ayanda', 'Buhle', 'Khaya', 'Langa',
  'Nkosi', 'Phila', 'Sanele', 'Themba', 'Vuyo', 'Zuko', 'Anele', 'Banele',
];

// Currency formatter for ZAR
export function formatZAR(amount: number): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Helper functions
function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randomDateInPast(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  date.setHours(randomInt(0, 23), randomInt(0, 59), randomInt(0, 59));
  return date.toISOString();
}

function recentTimestamp(minutesAgo: number = 60): string {
  const date = new Date();
  date.setMinutes(date.getMinutes() - Math.floor(Math.random() * minutesAgo));
  return date.toISOString();
}

function veryRecentTimestamp(minutesAgo: number = 15): string {
  const date = new Date();
  date.setMinutes(date.getMinutes() - Math.floor(Math.random() * minutesAgo));
  date.setSeconds(Math.floor(Math.random() * 60));
  return date.toISOString();
}

// Get time-based activity level (more active during day)
function getTimeBasedActivityLevel(): 'low' | 'normal' | 'high' {
  const hour = new Date().getHours();
  if (hour >= 6 && hour <= 10) return 'high'; // Morning grazing
  if (hour >= 16 && hour <= 19) return 'high'; // Evening grazing
  if (hour >= 22 || hour <= 5) return 'low'; // Night rest
  return 'normal';
}

function generateTagId(): string {
  return `DK${randomInt(10000, 99999)}`;
}

// Generate livestock data
export function generateLivestockData(count: number = 50): Livestock[] {
  const livestock: Livestock[] = [];
  const farm = randomElement(FARM_LOCATIONS);

  for (let i = 0; i < count; i++) {
    const gender = randomElement(['bull', 'cow', 'heifer', 'steer', 'calf'] as const);
    const age = randomInt(6, 120); // 6 months to 10 years
    const baseWeight = gender === 'calf' ? randomInt(80, 200) : 
                      gender === 'heifer' ? randomInt(300, 450) :
                      gender === 'cow' ? randomInt(400, 650) :
                      randomInt(600, 900);
    
    // More realistic health status distribution
    const healthRand = Math.random();
    const healthStatus: Livestock['healthStatus'] = 
      healthRand > 0.90 ? 'critical' :
      healthRand > 0.80 ? 'alert' :
      healthRand > 0.70 ? 'monitoring' :
      'healthy';
    
    // Time-based activity with some randomness
    const baseActivity = getTimeBasedActivityLevel();
    const activityLevel = Math.random() > 0.7 ? baseActivity : 
      randomElement(['low', 'normal', 'high'] as const);
    
    // Temperature varies with health status
    let temperature: number;
    if (healthStatus === 'critical') {
      temperature = randomFloat(40.5, 41.5); // Fever
    } else if (healthStatus === 'alert') {
      temperature = randomFloat(39.5, 40.5); // Elevated
    } else if (healthStatus === 'monitoring') {
      temperature = randomFloat(38.5, 39.5); // Slightly elevated
    } else {
      temperature = randomFloat(37.5, 39.0); // Normal range
    }
    
    // Location with slight variation around farm center (more realistic spread)
    const spread = randomFloat(0.02, 0.08); // Vary spread distance
    const angle = randomFloat(0, 2 * Math.PI);
    const location = {
      lat: farm.lat + Math.cos(angle) * spread,
      lng: farm.lng + Math.sin(angle) * spread,
      timestamp: veryRecentTimestamp(30), // More recent for live feel
    };

    livestock.push({
      id: `livestock-${i + 1}`,
      name: randomElement(CATTLE_NAMES),
      tagId: generateTagId(),
      breed: randomElement(BREEDS),
      age,
      gender,
      weight: baseWeight + randomInt(-50, 50),
      healthStatus,
      location,
      lastMovement: veryRecentTimestamp(45),
      batteryLevel: randomInt(25, 100), // Most collars have decent battery
      temperature,
      activityLevel,
      pastureZone: `Zone ${randomInt(1, 8)}`,
      farmId: `farm-${FARM_LOCATIONS.indexOf(farm) + 1}`,
      farmName: farm.name,
    });
  }

  return livestock;
}

// Generate alerts data
export function generateAlertsData(count: number = 20): Alert[] {
  const alerts: Alert[] = [];
  const alertTypes: Alert['type'][] = ['theft', 'health', 'fence_breach', 'battery_low', 'movement_anomaly', 'pasture_utilization'];
  const severities: Alert['severity'][] = ['low', 'medium', 'high', 'critical'];
  
  const farm = randomElement(FARM_LOCATIONS);
  const livestock = generateLivestockData(10);

  for (let i = 0; i < count; i++) {
    const type = randomElement(alertTypes);
    const severity = randomElement(severities);
    const livestockRef = randomElement(livestock);
    
    let title = '';
    let description = '';
    
    switch (type) {
      case 'theft':
        title = `Potential Theft Alert - ${livestockRef.name}`;
        description = `Unusual movement pattern detected. ${livestockRef.name} (${livestockRef.tagId}) has moved outside normal grazing area at high speed.`;
        break;
      case 'health':
        title = `Health Alert - ${livestockRef.name}`;
        description = `${livestockRef.name} showing abnormal vital signs. Temperature: ${livestockRef.temperature.toFixed(1)}°C, Activity: ${livestockRef.activityLevel}.`;
        break;
      case 'fence_breach':
        title = `Fence Breach - ${livestockRef.name}`;
        description = `${livestockRef.name} has breached virtual fence boundary in ${livestockRef.pastureZone}.`;
        break;
      case 'battery_low':
        title = `Low Battery - ${livestockRef.name}`;
        description = `Collar battery for ${livestockRef.name} is at ${livestockRef.batteryLevel}%. Please recharge soon.`;
        break;
      case 'movement_anomaly':
        title = `Movement Anomaly Detected`;
        description = `Unusual movement pattern detected for ${livestockRef.name}. Possible distress or predator activity.`;
        break;
      case 'pasture_utilization':
        title = `Pasture Utilization Alert`;
        description = `Zone ${livestockRef.pastureZone} utilization is above optimal levels. Consider rotating livestock.`;
        break;
    }

    // More realistic status distribution (recent alerts more likely to be active)
    const alertAge = Math.random();
    let status: Alert['status'];
    if (alertAge > 0.7) {
      status = 'active'; // Recent alerts are active
    } else if (alertAge > 0.4) {
      status = 'acknowledged'; // Medium age alerts acknowledged
    } else {
      status = 'resolved'; // Older alerts resolved
    }

    alerts.push({
      id: `alert-${Date.now()}-${i}`,
      type,
      severity,
      title,
      description,
      timestamp: recentTimestamp(1440), // Within last 24 hours
      location: livestockRef.location,
      livestockId: livestockRef.id,
      livestockName: livestockRef.name,
      status,
      farmId: livestockRef.farmId,
      farmName: livestockRef.farmName,
    });
  }

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Generate fence events data
export function generateFenceEventsData(count: number = 30): FenceEvent[] {
  const events: FenceEvent[] = [];
  const eventTypes: FenceEvent['type'][] = ['breach', 'return', 'near_breach', 'zone_entry', 'zone_exit', 'fence_shift'];
  const severities: FenceEvent['severity'][] = ['low', 'medium', 'high'];
  
  const farm = randomElement(FARM_LOCATIONS);
  const livestock = generateLivestockData(15);

  for (let i = 0; i < count; i++) {
    const type = randomElement(eventTypes);
    const severity = randomElement(severities);
    const livestockRef = randomElement(livestock);
    
    let description = '';
    let duration: number | undefined;
    
    if (type === 'breach') {
      duration = randomInt(5, 120); // 5 minutes to 2 hours
    }

    events.push({
      id: `fence-event-${Date.now()}-${i}`,
      type,
      livestockId: livestockRef.id,
      livestockName: livestockRef.name,
      timestamp: recentTimestamp(1440), // Within last 24 hours
      location: {
        lat: livestockRef.location.lat + randomFloat(-0.01, 0.01),
        lng: livestockRef.location.lng + randomFloat(-0.01, 0.01),
      },
      fenceZone: livestockRef.pastureZone,
      severity,
      duration,
      farmId: livestockRef.farmId,
      farmName: livestockRef.farmName,
    });
  }

  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Get farm statistics
export interface FarmStats {
  farmId: string;
  farmName: string;
  livestockCount: number;
  healthyCount: number;
  alertCount: number;
  activeAlerts: number;
  averageBatteryLevel: number;
  totalFenceBreaches: number;
  averagePastureUtilization: number;
  systemUptime: number; // percentage
  lastUpdate: string;
}

export function getFarmStats(farmId?: string): FarmStats[] {
  const livestock = getLivestockData();
  const alerts = getAlertsData();
  const fenceEvents = getFenceEventsData();
  const pastures = getPastureData();

  const farmMap = new Map<string, {
    livestock: Livestock[];
    alerts: Alert[];
    fenceEvents: FenceEvent[];
    pastures: PastureUtilization[];
  }>();

  // Group by farm
  livestock.forEach(animal => {
    if (farmId && animal.farmId !== farmId) return;
    if (!farmMap.has(animal.farmId)) {
      farmMap.set(animal.farmId, { livestock: [], alerts: [], fenceEvents: [], pastures: [] });
    }
    farmMap.get(animal.farmId)!.livestock.push(animal);
  });

  alerts.forEach(alert => {
    if (farmId && alert.farmId !== farmId) return;
    if (farmMap.has(alert.farmId)) {
      farmMap.get(alert.farmId)!.alerts.push(alert);
    }
  });

  fenceEvents.forEach(event => {
    if (farmId && event.farmId !== farmId) return;
    if (farmMap.has(event.farmId)) {
      farmMap.get(event.farmId)!.fenceEvents.push(event);
    }
  });

  pastures.forEach(pasture => {
    if (farmId && pasture.farmId !== farmId) return;
    if (farmMap.has(pasture.farmId)) {
      farmMap.get(pasture.farmId)!.pastures.push(pasture);
    }
  });

  const stats: FarmStats[] = [];

  farmMap.forEach((data, id) => {
    const farmLivestock = data.livestock;
    const farmAlerts = data.alerts;
    const farmFenceEvents = data.fenceEvents;
    const farmPastures = data.pastures;

    const healthyCount = farmLivestock.filter(a => a.healthStatus === 'healthy').length;
    const activeAlerts = farmAlerts.filter(a => a.status === 'active').length;
    const averageBattery = farmLivestock.length > 0
      ? Math.round(farmLivestock.reduce((sum, a) => sum + a.batteryLevel, 0) / farmLivestock.length)
      : 0;
    const breaches = farmFenceEvents.filter(e => e.type === 'breach').length;
    const avgUtilization = farmPastures.length > 0
      ? Math.round(farmPastures.reduce((sum, p) => sum + p.utilization, 0) / farmPastures.length)
      : 0;

    stats.push({
      farmId: id,
      farmName: farmLivestock[0]?.farmName || 'Unknown Farm',
      livestockCount: farmLivestock.length,
      healthyCount,
      alertCount: farmAlerts.length,
      activeAlerts,
      averageBatteryLevel: averageBattery,
      totalFenceBreaches: breaches,
      averagePastureUtilization: avgUtilization,
      systemUptime: 95 + randomInt(0, 5), // 95-100% uptime
      lastUpdate: new Date().toISOString(),
    });
  });

  return stats;
}

// Generate pasture utilization data
export function generatePastureData(count: number = 12): PastureUtilization[] {
  const pastures: PastureUtilization[] = [];
  const farm = randomElement(FARM_LOCATIONS);
  const qualityLevels: PastureUtilization['quality'][] = ['excellent', 'good', 'fair', 'poor'];

  for (let i = 0; i < count; i++) {
    const zoneId = `zone-${i + 1}`;
    const utilization = randomInt(30, 95);
    const livestockCount = randomInt(5, 45);
    const area = randomFloat(10, 150); // hectares
    const grassHeight = randomFloat(5, 25); // cm
    
    // Determine quality based on utilization and grass height
    let quality: PastureUtilization['quality'] = 'good';
    if (utilization < 50 && grassHeight > 15) quality = 'excellent';
    else if (utilization > 80 || grassHeight < 8) quality = 'poor';
    else if (utilization > 65 || grassHeight < 12) quality = 'fair';

    // Generate polygon coordinates for zone (simplified rectangle)
    const baseLat = farm.lat + (i % 4) * 0.1;
    const baseLng = farm.lng + Math.floor(i / 4) * 0.1;
    
    const coordinates = [
      { lat: baseLat, lng: baseLng },
      { lat: baseLat + 0.05, lng: baseLng },
      { lat: baseLat + 0.05, lng: baseLng + 0.05 },
      { lat: baseLat, lng: baseLng + 0.05 },
    ];

    pastures.push({
      id: `pasture-${i + 1}`,
      zoneId,
      zoneName: `Zone ${i + 1}`,
      farmId: farm.name.toLowerCase().replace(/\s+/g, '-'),
      farmName: farm.name,
      utilization,
      livestockCount,
      area: Math.round(area * 10) / 10,
      grassHeight: Math.round(grassHeight * 10) / 10,
      quality,
      lastUpdated: recentTimestamp(180), // Within last 3 hours
      coordinates,
    });
  }

  return pastures;
}

// Pre-generated data for consistent API responses
let cachedLivestock: Livestock[] | null = null;
let cachedAlerts: Alert[] | null = null;
let cachedFenceEvents: FenceEvent[] | null = null;
let cachedPastures: PastureUtilization[] | null = null;

export function getLivestockData(): Livestock[] {
  if (!cachedLivestock) {
    cachedLivestock = generateLivestockData(75);
  }
  // Update some data to feel "live" - simulate real-time updates
  cachedLivestock.forEach(animal => {
    if (Math.random() > 0.7) {
      // Update location timestamp (animal moved)
      animal.location.timestamp = veryRecentTimestamp(30);
      animal.lastMovement = veryRecentTimestamp(45);
      
      // Gradually decrease battery (realistic drain)
      animal.batteryLevel = Math.max(15, animal.batteryLevel - randomInt(0, 1));
      
      // Occasionally update activity level based on time
      if (Math.random() > 0.8) {
        animal.activityLevel = getTimeBasedActivityLevel();
      }
      
      // Small location drift (grazing movement)
      if (Math.random() > 0.9) {
        animal.location.lat += randomFloat(-0.001, 0.001);
        animal.location.lng += randomFloat(-0.001, 0.001);
      }
    }
  });
  return cachedLivestock;
}

export function getAlertsData(): Alert[] {
  if (!cachedAlerts) {
    cachedAlerts = generateAlertsData(25);
  }
  // Occasionally add new alerts (simulate real-time alert generation)
  if (Math.random() > 0.85) {
    const newAlert = generateAlertsData(1)[0];
    newAlert.timestamp = new Date().toISOString();
    newAlert.status = 'active'; // New alerts are always active
    cachedAlerts.unshift(newAlert);
    cachedAlerts = cachedAlerts.slice(0, 30); // Keep max 30 alerts
  }
  // Occasionally auto-resolve old alerts
  cachedAlerts.forEach(alert => {
    if (alert.status === 'active' && Math.random() > 0.95) {
      const alertAge = Date.now() - new Date(alert.timestamp).getTime();
      if (alertAge > 2 * 60 * 60 * 1000) { // Older than 2 hours
        alert.status = Math.random() > 0.5 ? 'acknowledged' : 'resolved';
      }
    }
  });
  return cachedAlerts;
}

export function getFenceEventsData(): FenceEvent[] {
  if (!cachedFenceEvents) {
    cachedFenceEvents = generateFenceEventsData(40);
  }
  // Occasionally add new events
  if (Math.random() > 0.85) {
    const newEvent = generateFenceEventsData(1)[0];
    newEvent.timestamp = new Date().toISOString();
    cachedFenceEvents.unshift(newEvent);
    cachedFenceEvents = cachedFenceEvents.slice(0, 50); // Keep max 50 events
  }
  return cachedFenceEvents;
}

export function getPastureData(): PastureUtilization[] {
  if (!cachedPastures) {
    cachedPastures = generatePastureData(12);
  }
  // Update utilization slightly to feel live (simulate grazing impact)
  cachedPastures.forEach(pasture => {
    if (Math.random() > 0.6) {
      // Utilization increases slightly as animals graze
      pasture.utilization = Math.max(20, Math.min(100, pasture.utilization + randomInt(-2, 4)));
      pasture.lastUpdated = veryRecentTimestamp(180);
      pasture.livestockCount = Math.max(0, pasture.livestockCount + randomInt(-2, 2));
      
      // Update grass height (decreases with utilization)
      if (pasture.utilization > 70) {
        pasture.grassHeight = Math.max(3, pasture.grassHeight - randomFloat(0.1, 0.5));
      } else if (pasture.utilization < 40) {
        pasture.grassHeight = Math.min(30, pasture.grassHeight + randomFloat(0.1, 0.3));
      }
      
      // Update quality based on new metrics
      if (pasture.utilization < 50 && pasture.grassHeight > 15) {
        pasture.quality = 'excellent';
      } else if (pasture.utilization > 80 || pasture.grassHeight < 8) {
        pasture.quality = 'poor';
      } else if (pasture.utilization > 65 || pasture.grassHeight < 12) {
        pasture.quality = 'fair';
      } else {
        pasture.quality = 'good';
      }
    }
  });
  return cachedPastures;
}

// Reset cache (useful for demo mode refresh)
export function resetMockDataCache() {
  cachedLivestock = null;
  cachedAlerts = null;
  cachedFenceEvents = null;
  cachedPastures = null;
}
