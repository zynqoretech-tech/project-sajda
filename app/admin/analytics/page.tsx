'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Calendar, Globe, Users, TrendingUp, Monitor, Smartphone, MapPin } from 'lucide-react';

interface VisitorStats {
  totalVisitors: number;
  totalVisits: number;
  uniqueVisitors: number;
  avgSessionDuration: number;
  bounceRate: number;
  topPages: Array<{ pageUrl: string; pageTitle: string; visits: number }>;
  deviceBreakdown: Array<{ deviceType: string; count: number }>;
  topReferrers: Array<{ domain: string; count: number }>;
  countryData: Array<{ country: string; count: number }>;
  dailyData: Array<{ date: string; visits: number; uniqueVisitors: number }>;
  browserData: Array<{ browser: string; count: number }>;
  osData: Array<{ os: string; count: number }>;
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState(30); // Last 30 days
  const supabase = createClient();

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      // Calculate date range
      const endDate = new Date();
      const startDate = new Date(endDate);
      startDate.setDate(startDate.getDate() - dateRange);

      // Fetch all visitor data for date range
      const { data: visitors, error } = await supabase
        .from('visitors')
        .select('*')
        .gte('visited_at', startDate.toISOString())
        .lte('visited_at', endDate.toISOString())
        .order('visited_at', { ascending: false });

      if (error) throw error;

      if (!visitors || visitors.length === 0) {
        setStats({
          totalVisitors: 0,
          totalVisits: 0,
          uniqueVisitors: 0,
          avgSessionDuration: 0,
          bounceRate: 0,
          topPages: [],
          deviceBreakdown: [],
          topReferrers: [],
          countryData: [],
          dailyData: [],
          browserData: [],
          osData: [],
        });
        return;
      }

      // Process analytics data
      const processedStats = processVisitorData(visitors);
      setStats(processedStats);
    } catch (error) {
      console.error('[v0] Analytics fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const processVisitorData = (visitors: any[]): VisitorStats => {
    // Total visits and unique visitors
    const totalVisits = visitors.length;
    const uniqueVisitorIds = new Set(visitors.map((v) => v.visitor_id));
    const totalVisitors = uniqueVisitorIds.size;

    // Average session duration
    const avgSessionDuration = Math.round(
      visitors.reduce((sum, v) => sum + (v.session_duration || 0), 0) / totalVisits
    );

    // Top pages
    const pageMap = new Map<string, { pageTitle: string; count: number }>();
    visitors.forEach((v) => {
      const key = v.page_url;
      const existing = pageMap.get(key) || { pageTitle: v.page_title, count: 0 };
      pageMap.set(key, { ...existing, count: existing.count + 1 });
    });

    const topPages = Array.from(pageMap.entries())
      .map(([url, data]) => ({
        pageUrl: url,
        pageTitle: data.pageTitle,
        visits: data.count,
      }))
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 10);

    // Device breakdown
    const deviceMap = new Map<string, number>();
    visitors.forEach((v) => {
      const device = v.device_type || 'unknown';
      deviceMap.set(device, (deviceMap.get(device) || 0) + 1);
    });

    const deviceBreakdown = Array.from(deviceMap.entries())
      .map(([device, count]) => ({ deviceType: device, count }))
      .sort((a, b) => b.count - a.count);

    // Top referrers
    const referrerMap = new Map<string, number>();
    visitors.forEach((v) => {
      if (v.referrer_domain) {
        referrerMap.set(v.referrer_domain, (referrerMap.get(v.referrer_domain) || 0) + 1);
      }
    });

    const topReferrers = Array.from(referrerMap.entries())
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Country data
    const countryMap = new Map<string, number>();
    visitors.forEach((v) => {
      if (v.country) {
        countryMap.set(v.country, (countryMap.get(v.country) || 0) + 1);
      }
    });

    const countryData = Array.from(countryMap.entries())
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Browser data
    const browserMap = new Map<string, number>();
    visitors.forEach((v) => {
      if (v.browser_name) {
        browserMap.set(v.browser_name, (browserMap.get(v.browser_name) || 0) + 1);
      }
    });

    const browserData = Array.from(browserMap.entries())
      .map(([browser, count]) => ({ browser, count }))
      .sort((a, b) => b.count - a.count);

    // OS data
    const osMap = new Map<string, number>();
    visitors.forEach((v) => {
      if (v.operating_system) {
        osMap.set(v.operating_system, (osMap.get(v.operating_system) || 0) + 1);
      }
    });

    const osData = Array.from(osMap.entries())
      .map(([os, count]) => ({ os, count }))
      .sort((a, b) => b.count - a.count);

    // Daily data
    const dailyMap = new Map<string, { visits: number; uniqueVisitors: Set<string> }>();
    visitors.forEach((v) => {
      const date = new Date(v.visited_at).toISOString().split('T')[0];
      const existing = dailyMap.get(date) || { visits: 0, uniqueVisitors: new Set() };
      existing.visits++;
      existing.uniqueVisitors.add(v.visitor_id);
      dailyMap.set(date, existing);
    });

    const dailyData = Array.from(dailyMap.entries())
      .map(([date, data]) => ({
        date,
        visits: data.visits,
        uniqueVisitors: data.uniqueVisitors.size,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return {
      totalVisitors,
      totalVisits,
      uniqueVisitors: totalVisitors,
      avgSessionDuration,
      bounceRate: 0, // Calculate based on single-page visits
      topPages,
      deviceBreakdown,
      topReferrers,
      countryData,
      dailyData,
      browserData,
      osData,
    };
  };

  const COLORS = ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8', '#e0f7ff'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800 mb-2">Loading Analytics...</div>
          <div className="text-gray-600">Processing visitor data</div>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-8">
        <div className="text-center text-gray-600">No visitor data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">Visitor tracking and engagement metrics</p>
        </div>
        <div className="flex gap-2">
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              onClick={() => setDateRange(days)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                dateRange === days
                  ? 'bg-[#0077b6] text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Last {days}D
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          icon={Users}
          title="Total Visitors"
          value={stats.totalVisitors}
          description="Unique visitor sessions"
        />
        <MetricCard
          icon={TrendingUp}
          title="Total Visits"
          value={stats.totalVisits}
          description="Page visits"
        />
        <MetricCard
          icon={Globe}
          title="Avg Session"
          value={`${stats.avgSessionDuration}s`}
          description="Average duration"
        />
        <MetricCard
          icon={Smartphone}
          title="Top Device"
          value={stats.deviceBreakdown[0]?.deviceType || 'N/A'}
          description={`${stats.deviceBreakdown[0]?.count || 0} visits`}
        />
        <MetricCard
          icon={MapPin}
          title="Top Country"
          value={stats.countryData[0]?.country || 'N/A'}
          description={`${stats.countryData[0]?.count || 0} visits`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Visits */}
        {stats.dailyData.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Visits</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="visits" stroke="#0077b6" />
                <Line type="monotone" dataKey="uniqueVisitors" stroke="#00b4d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Device Breakdown */}
        {stats.deviceBreakdown.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Device Type</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.deviceBreakdown}
                  dataKey="count"
                  nameKey="deviceType"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {stats.deviceBreakdown.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Top Pages */}
        {stats.topPages.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Top Pages</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={stats.topPages.slice(0, 5)}
                layout="vertical"
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="pageTitle" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="visits" fill="#0077b6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Browser Distribution */}
        {stats.browserData.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Browser</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.browserData}
                  dataKey="count"
                  nameKey="browser"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {stats.browserData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Top Referrers Table */}
      {stats.topReferrers.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Traffic Sources</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Domain</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Visits</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">%</th>
                </tr>
              </thead>
              <tbody>
                {stats.topReferrers.slice(0, 10).map((referrer, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-800">{referrer.domain}</td>
                    <td className="text-right py-3 px-4 text-gray-800">{referrer.count}</td>
                    <td className="text-right py-3 px-4 text-gray-600">
                      {((referrer.count / stats.totalVisits) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon: Icon,
  title,
  value,
  description,
}: {
  icon: React.ComponentType<{ className: string }>;
  title: string;
  value: string | number;
  description: string;
}) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>
        <Icon className="w-8 h-8 text-[#0077b6]" />
      </div>
    </div>
  );
}
