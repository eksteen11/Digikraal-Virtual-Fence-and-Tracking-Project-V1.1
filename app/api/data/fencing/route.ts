import { NextResponse } from 'next/server';
import { getFenceEventsData, type FenceEvent } from '@/lib/mockData';

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const zone = searchParams.get('zone');
    const farmId = searchParams.get('farmId');
    const severity = searchParams.get('severity');
    const limit = searchParams.get('limit');
    const hoursAgo = searchParams.get('hoursAgo');

    let events = getFenceEventsData();

    // Filter by type
    if (type) {
      events = events.filter(event => event.type === type);
    }

    // Filter by zone
    if (zone) {
      events = events.filter(event => event.fenceZone === zone);
    }

    // Filter by farm
    if (farmId) {
      events = events.filter(event => event.farmId === farmId);
    }

    // Filter by severity
    if (severity) {
      events = events.filter(event => event.severity === severity);
    }

    // Filter by time (events within last N hours)
    if (hoursAgo) {
      const hours = parseInt(hoursAgo);
      if (!isNaN(hours) && hours > 0) {
        const cutoffTime = new Date();
        cutoffTime.setHours(cutoffTime.getHours() - hours);
        events = events.filter(event => new Date(event.timestamp) >= cutoffTime);
      }
    }

    // Limit results
    if (limit) {
      const limitNum = parseInt(limit);
      if (!isNaN(limitNum) && limitNum > 0) {
        events = events.slice(0, limitNum);
      }
    }

    // Calculate summary statistics
    const breachCount = events.filter(e => e.type === 'breach').length;
    const returnCount = events.filter(e => e.type === 'return').length;
    const highSeverityCount = events.filter(e => e.severity === 'high').length;
    
    // Group by type
    const eventsByType: Record<string, number> = {};
    events.forEach(event => {
      eventsByType[event.type] = (eventsByType[event.type] || 0) + 1;
    });

    // Average breach duration
    const breachEvents = events.filter(e => e.type === 'breach' && e.duration);
    const avgBreachDuration = breachEvents.length > 0
      ? Math.round(breachEvents.reduce((sum, e) => sum + (e.duration || 0), 0) / breachEvents.length)
      : 0;

    return NextResponse.json({
      success: true,
      data: events,
      count: events.length,
      summary: {
        breachCount,
        returnCount,
        highSeverityCount,
        avgBreachDuration,
        byType: eventsByType,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching fence events data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch fence events data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

