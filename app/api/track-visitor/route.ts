import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

interface VisitorData {
  pageUrl: string;
  pageTitle: string;
  pagePath: string;
  referrer: string;
  userAgent: string;
  visitorId: string;
  screenResolution?: string;
  scrollDepth?: number;
  clickCount?: number;
  sessionDuration?: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: VisitorData = await request.json();

    // Get client IP
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    // Parse user agent to extract device and browser info
    const userAgent = body.userAgent || '';
    const deviceInfo = parseUserAgent(userAgent);

    // Parse referrer to get domain
    const referrerDomain = parseReferrerDomain(body.referrer);

    const supabase = await createClient();

    // Insert visitor record
    const { data, error } = await supabase
      .from('visitors')
      .insert([
        {
          page_url: body.pageUrl,
          page_title: body.pageTitle,
          page_path: body.pagePath,
          referrer_url: body.referrer,
          referrer_domain: referrerDomain,
          user_agent: userAgent,
          browser_name: deviceInfo.browserName,
          browser_version: deviceInfo.browserVersion,
          operating_system: deviceInfo.os,
          device_type: deviceInfo.deviceType,
          visitor_ip: clientIp,
          visitor_id: body.visitorId,
          scroll_depth: body.scrollDepth || 0,
          click_count: body.clickCount || 0,
          session_duration: body.sessionDuration || 0,
          visited_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) {
      console.error('Visitor tracking error:', error);
      return NextResponse.json(
        { error: 'Failed to track visitor' },
        { status: 500 }
      );
    }

    // Update page analytics summary (async, don't wait)
    updatePageAnalytics(supabase, body.pageUrl, body.pageTitle);

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Track visitor error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function parseUserAgent(userAgent: string): {
  browserName: string;
  browserVersion: string;
  os: string;
  deviceType: string;
} {
  let browserName = 'Unknown';
  let browserVersion = 'Unknown';
  let os = 'Unknown';
  let deviceType = 'desktop';

  // Detect device type
  if (/mobile/i.test(userAgent)) {
    deviceType = 'mobile';
  } else if (/tablet|ipad/i.test(userAgent)) {
    deviceType = 'tablet';
  }

  // Detect OS
  if (/Windows/i.test(userAgent)) os = 'Windows';
  else if (/Mac/i.test(userAgent)) os = 'macOS';
  else if (/Linux/i.test(userAgent)) os = 'Linux';
  else if (/Android/i.test(userAgent)) os = 'Android';
  else if (/iPhone|iPad/i.test(userAgent)) os = 'iOS';

  // Detect browser
  if (/Edg/i.test(userAgent)) {
    browserName = 'Edge';
    const match = userAgent.match(/Edg[e]?\/([\d.]+)/);
    browserVersion = match ? match[1] : 'Unknown';
  } else if (/Chrome/i.test(userAgent) && !/Chromium/i.test(userAgent)) {
    browserName = 'Chrome';
    const match = userAgent.match(/Chrome\/([\d.]+)/);
    browserVersion = match ? match[1] : 'Unknown';
  } else if (/Safari/i.test(userAgent)) {
    browserName = 'Safari';
    const match = userAgent.match(/Version\/([\d.]+)/);
    browserVersion = match ? match[1] : 'Unknown';
  } else if (/Firefox/i.test(userAgent)) {
    browserName = 'Firefox';
    const match = userAgent.match(/Firefox\/([\d.]+)/);
    browserVersion = match ? match[1] : 'Unknown';
  }

  return { browserName, browserVersion, os, deviceType };
}

function parseReferrerDomain(referrer: string): string | null {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    return url.hostname;
  } catch {
    return null;
  }
}

async function updatePageAnalytics(
  supabase: any,
  pageUrl: string,
  pageTitle: string
) {
  try {
    const today = new Date().toISOString().split('T')[0];

    // Try to update existing record
    const { data: existing } = await supabase
      .from('page_analytics_summary')
      .select('id')
      .eq('page_url', pageUrl)
      .eq('date', today)
      .single();

    if (existing) {
      await supabase
        .from('page_analytics_summary')
        .update({
          total_visits: supabase.raw('total_visits + 1'),
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('page_analytics_summary')
        .insert([
          {
            page_url: pageUrl,
            page_title: pageTitle,
            date: today,
            total_visits: 1,
            unique_visitors: 1,
            updated_at: new Date().toISOString(),
          },
        ]);
    }
  } catch (error) {
    console.error('Update page analytics error:', error);
  }
}
