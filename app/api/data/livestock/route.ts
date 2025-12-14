import { NextResponse } from 'next/server';
import { getLivestockData, type Livestock } from '@/lib/mockData';

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const farmId = searchParams.get('farmId');
    const healthStatus = searchParams.get('healthStatus');
    const pastureZone = searchParams.get('pastureZone');
    const limit = searchParams.get('limit');
    const minBattery = searchParams.get('minBattery');

    let livestock = getLivestockData();

    // Filter by farm
    if (farmId) {
      livestock = livestock.filter(animal => animal.farmId === farmId);
    }

    // Filter by health status
    if (healthStatus) {
      livestock = livestock.filter(animal => animal.healthStatus === healthStatus);
    }

    // Filter by pasture zone
    if (pastureZone) {
      livestock = livestock.filter(animal => animal.pastureZone === pastureZone);
    }

    // Filter by minimum battery level
    if (minBattery) {
      const minBatteryNum = parseInt(minBattery);
      if (!isNaN(minBatteryNum)) {
        livestock = livestock.filter(animal => animal.batteryLevel >= minBatteryNum);
      }
    }

    // Limit results
    if (limit) {
      const limitNum = parseInt(limit);
      if (!isNaN(limitNum) && limitNum > 0) {
        livestock = livestock.slice(0, limitNum);
      }
    }

    // Calculate summary statistics
    const healthyCount = livestock.filter(a => a.healthStatus === 'healthy').length;
    const averageBattery = livestock.length > 0
      ? Math.round(livestock.reduce((sum, a) => sum + a.batteryLevel, 0) / livestock.length)
      : 0;
    const lowBatteryCount = livestock.filter(a => a.batteryLevel < 30).length;

    return NextResponse.json({
      success: true,
      data: livestock,
      count: livestock.length,
      summary: {
        healthyCount,
        averageBattery,
        lowBatteryCount,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching livestock data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch livestock data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

