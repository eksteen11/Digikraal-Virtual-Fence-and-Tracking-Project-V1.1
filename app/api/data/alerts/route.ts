import { NextResponse } from 'next/server';
import { getAlertsData, type Alert } from '@/lib/mockData';

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const type = searchParams.get('type');
    const severity = searchParams.get('severity');
    const farmId = searchParams.get('farmId');
    const limit = searchParams.get('limit');
    const hoursAgo = searchParams.get('hoursAgo');

    let alerts = getAlertsData();

    // Filter by status
    if (status) {
      alerts = alerts.filter(alert => alert.status === status);
    }

    // Filter by type
    if (type) {
      alerts = alerts.filter(alert => alert.type === type);
    }

    // Filter by severity
    if (severity) {
      alerts = alerts.filter(alert => alert.severity === severity);
    }

    // Filter by farm
    if (farmId) {
      alerts = alerts.filter(alert => alert.farmId === farmId);
    }

    // Filter by time (alerts within last N hours)
    if (hoursAgo) {
      const hours = parseInt(hoursAgo);
      if (!isNaN(hours) && hours > 0) {
        const cutoffTime = new Date();
        cutoffTime.setHours(cutoffTime.getHours() - hours);
        alerts = alerts.filter(alert => new Date(alert.timestamp) >= cutoffTime);
      }
    }

    // Limit results
    if (limit) {
      const limitNum = parseInt(limit);
      if (!isNaN(limitNum) && limitNum > 0) {
        alerts = alerts.slice(0, limitNum);
      }
    }

    // Calculate summary statistics
    const activeCount = alerts.filter(a => a.status === 'active').length;
    const criticalCount = alerts.filter(a => a.severity === 'critical').length;
    const highSeverityCount = alerts.filter(a => a.severity === 'high' || a.severity === 'critical').length;
    
    // Group by type
    const alertsByType: Record<string, number> = {};
    alerts.forEach(alert => {
      alertsByType[alert.type] = (alertsByType[alert.type] || 0) + 1;
    });

    return NextResponse.json({
      success: true,
      data: alerts,
      count: alerts.length,
      summary: {
        activeCount,
        criticalCount,
        highSeverityCount,
        byType: alertsByType,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching alerts data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch alerts data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

