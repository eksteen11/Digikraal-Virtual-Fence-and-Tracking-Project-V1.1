import { NextResponse } from 'next/server';
import { getPastureData, type PastureUtilization } from '@/lib/mockData';

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const zoneId = searchParams.get('zoneId');
    const farmId = searchParams.get('farmId');
    const minUtilization = searchParams.get('minUtilization');
    const maxUtilization = searchParams.get('maxUtilization');
    const quality = searchParams.get('quality');

    let pastures = getPastureData();

    // Filter by zone
    if (zoneId) {
      pastures = pastures.filter(pasture => pasture.zoneId === zoneId);
    }

    // Filter by farm
    if (farmId) {
      pastures = pastures.filter(pasture => pasture.farmId === farmId);
    }

    // Filter by minimum utilization
    if (minUtilization) {
      const min = parseInt(minUtilization);
      if (!isNaN(min)) {
        pastures = pastures.filter(pasture => pasture.utilization >= min);
      }
    }

    // Filter by maximum utilization
    if (maxUtilization) {
      const max = parseInt(maxUtilization);
      if (!isNaN(max)) {
        pastures = pastures.filter(pasture => pasture.utilization <= max);
      }
    }

    // Filter by quality
    if (quality) {
      pastures = pastures.filter(pasture => pasture.quality === quality);
    }

    // Calculate summary statistics
    const totalArea = pastures.reduce((sum, p) => sum + p.area, 0);
    const totalLivestock = pastures.reduce((sum, p) => sum + p.livestockCount, 0);
    const averageUtilization = pastures.length > 0
      ? Math.round(pastures.reduce((sum, p) => sum + p.utilization, 0) / pastures.length)
      : 0;
    const averageGrassHeight = pastures.length > 0
      ? Math.round(pastures.reduce((sum, p) => sum + p.grassHeight, 0) / pastures.length * 10) / 10
      : 0;
    
    // Group by quality
    const pasturesByQuality: Record<string, number> = {};
    pastures.forEach(pasture => {
      pasturesByQuality[pasture.quality] = (pasturesByQuality[pasture.quality] || 0) + 1;
    });

    // Find zones needing attention (high utilization or poor quality)
    const needsAttention = pastures.filter(p => p.utilization > 80 || p.quality === 'poor').length;

    return NextResponse.json({
      success: true,
      data: pastures,
      count: pastures.length,
      summary: {
        totalArea: Math.round(totalArea * 10) / 10,
        totalLivestock,
        averageUtilization,
        averageGrassHeight,
        needsAttention,
        byQuality: pasturesByQuality,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching pasture data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch pasture data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

