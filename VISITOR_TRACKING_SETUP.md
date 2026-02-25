# Visitor Tracking System Setup Guide

## Overview

Your website now includes a comprehensive visitor tracking and analytics system that records:
- **Visitor information**: Device type, browser, operating system, IP address
- **Source tracking**: Referrer domain, URL, UTM parameters
- **Engagement metrics**: Session duration, scroll depth, click count
- **Location data**: Country, city information
- **Detailed analytics dashboard**: Real-time visitor insights in the admin panel

---

## Database Tables

### 1. **visitors** - Individual visit records
Stores detailed information about each visitor session:
```sql
- id: UUID (unique record ID)
- visitor_id: TEXT (unique visitor session identifier)
- page_url: TEXT (full URL visited)
- page_title: TEXT (page title)
- page_path: TEXT (URL path)
- referrer_url: TEXT (where visitor came from)
- referrer_domain: TEXT (domain of referrer)
- utm_source: TEXT (campaign source)
- utm_medium: TEXT (campaign medium)
- utm_campaign: TEXT (campaign name)
- user_agent: TEXT (browser/device info)
- browser_name: TEXT ('Chrome', 'Safari', 'Firefox', etc.)
- browser_version: TEXT (browser version number)
- operating_system: TEXT ('Windows', 'macOS', 'Linux', 'iOS', 'Android')
- device_type: TEXT ('desktop', 'mobile', 'tablet')
- country: TEXT (visitor country)
- country_code: TEXT (ISO country code)
- city: TEXT (visitor city)
- visitor_ip: TEXT (IP address)
- session_duration: INTEGER (in seconds)
- scroll_depth: INTEGER (percentage 0-100)
- click_count: INTEGER (number of clicks)
- visited_at: TIMESTAMP (when visit occurred)
```

### 2. **page_analytics_summary** - Daily page statistics
Aggregated daily statistics per page:
```sql
- id: UUID
- page_url: TEXT
- page_title: TEXT
- date: DATE
- unique_visitors: INTEGER
- total_visits: INTEGER
- avg_session_duration: DECIMAL
- total_clicks: INTEGER
- bounce_rate: DECIMAL (percentage)
```

### 3. **traffic_sources** - Traffic source analysis
Aggregated traffic source data:
```sql
- id: UUID
- referrer_domain: TEXT
- referrer_url: TEXT
- utm_source: TEXT
- utm_medium: TEXT
- utm_campaign: TEXT
- visit_count: INTEGER
- click_count: INTEGER
- date: DATE
```

---

## Setup Instructions

### Step 1: Create Database Tables

Open **Supabase Dashboard** → **SQL Editor** and run this SQL:

```sql
-- Enhanced Visitor Tracking Table with detailed analytics
create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  -- Visit information
  page_url text not null,
  page_title text,
  page_path text,
  -- Visitor information
  visitor_id text unique,
  -- Source & Referrer
  referrer_url text,
  referrer_domain text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  -- Device & Browser Info
  user_agent text,
  browser_name text,
  browser_version text,
  operating_system text,
  device_type text, -- 'mobile', 'tablet', 'desktop'
  -- Location (if available)
  country text,
  country_code text,
  city text,
  -- IP Address (for geographic analysis)
  visitor_ip text,
  -- Engagement metrics
  session_duration integer,
  scroll_depth integer, -- percentage 0-100
  click_count integer default 0,
  -- Timestamps
  visited_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_activity_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create indexes for faster queries
create index idx_visitors_page_url on public.visitors(page_url);
create index idx_visitors_visited_at on public.visitors(visited_at);
create index idx_visitors_referrer_domain on public.visitors(referrer_domain);
create index idx_visitors_device_type on public.visitors(device_type);
create index idx_visitors_country on public.visitors(country);

-- Create page summary table for daily analytics
create table if not exists public.page_analytics_summary (
  id uuid primary key default gen_random_uuid(),
  page_url text not null,
  page_title text,
  date date not null,
  unique_visitors integer default 0,
  total_visits integer default 0,
  avg_session_duration decimal(10, 2) default 0,
  total_clicks integer default 0,
  bounce_rate decimal(5, 2) default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(page_url, date)
);

-- Enable RLS
alter table public.visitors enable row level security;
alter table public.page_analytics_summary enable row level security;

-- RLS Policies
create policy "visitors_insert_public" on public.visitors
  for insert with check (true);

create policy "visitors_select_admin" on public.visitors
  for select using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid()
    )
  );

create policy "page_analytics_select" on public.page_analytics_summary
  for select using (true);
```

### Step 2: How Visitor Tracking Works

**Automatic Tracking:**
- When a user visits any page on your website, the `VisitorTracker` component automatically initializes
- It tracks: page URL, referrer, device type, browser, OS, IP address, session duration, clicks, scroll depth
- Data is sent to `/api/track-visitor` endpoint every time a user leaves the page (via `beforeunload`)

**What Gets Tracked:**
```
1. Page Information
   - Full URL (page_url)
   - Page title (page_title)
   - Page path (page_path)

2. Visitor Source
   - Referrer URL (page_url)
   - Referrer domain (e.g., 'google.com')
   - UTM parameters (source, medium, campaign)

3. Device & Browser
   - User agent string
   - Browser name (Chrome, Safari, Firefox, Edge)
   - Browser version
   - Operating system (Windows, macOS, Linux, iOS, Android)
   - Device type (desktop, mobile, tablet)

4. Engagement
   - Session duration (seconds)
   - Scroll depth (% of page scrolled)
   - Click count

5. Network
   - Visitor IP address (for location analysis)
```

### Step 3: View Analytics in Admin Panel

1. Login to admin panel at `/admin/login`
2. Click **"Analytics"** in the sidebar
3. View:
   - **Key Metrics**: Total visitors, visits, session duration, top device
   - **Daily Visits Chart**: Line chart showing visit trends over time
   - **Device Breakdown**: Pie chart of desktop/mobile/tablet distribution
   - **Top Pages**: Which pages get the most traffic
   - **Browser Distribution**: Browser usage breakdown
   - **Top Traffic Sources**: Where visitors are coming from
   - **Country Data**: Geographic distribution of visitors

---

## API Endpoint Reference

### POST /api/track-visitor

**Request Body:**
```json
{
  "pageUrl": "https://example.com/products",
  "pageTitle": "Products - EFCO",
  "pagePath": "/products",
  "referrer": "https://google.com/search?q=flooring",
  "userAgent": "Mozilla/5.0...",
  "visitorId": "visitor_123456_abc",
  "scrollDepth": 75,
  "clickCount": 5,
  "sessionDuration": 120
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-of-visit",
    "visitor_id": "visitor_123456_abc",
    "page_url": "https://example.com/products",
    "visited_at": "2024-02-25T10:30:00Z"
  }
}
```

---

## Analytics Dashboard Features

### 1. Key Metrics
- **Total Visitors**: Unique visitor count in selected period
- **Total Visits**: All page visits combined
- **Avg Session**: Average time spent per visit
- **Top Device**: Most used device type with visit count
- **Top Country**: Most traffic from which country

### 2. Charts

**Daily Visits Line Chart**
- Shows visit trend over time
- Tracks both total visits and unique visitors
- Helps identify peak traffic periods

**Device Type Pie Chart**
- Distribution: Desktop, Mobile, Tablet
- Percentage breakdown of device usage

**Top Pages Bar Chart**
- Horizontal bar chart of most-visited pages
- Shows which content attracts most traffic

**Browser Distribution Pie Chart**
- Chrome, Safari, Firefox, Edge distribution
- Identifies which browsers your audience uses

### 3. Traffic Sources Table
- **Domain**: Where visitors came from
- **Visits**: Number of visits from each source
- **%**: Percentage of total traffic
- Useful for SEO and marketing campaign analysis

### 4. Date Range Filtering
- **Last 7 Days**: Short-term trends
- **Last 30 Days**: Monthly overview (default)
- **Last 90 Days**: Quarterly analysis

---

## Advanced Features

### Filter Visitors by Date Range
```typescript
// Automatically handled in the analytics page
// Click "Last 7D", "Last 30D", or "Last 90D" buttons
```

### Custom Date Ranges
```typescript
// To add custom date ranges, edit the analytics page:
const [customDateRange, setCustomDateRange] = useState({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
});
```

### Export Analytics Data
```typescript
// To add CSV export feature to analytics dashboard:
const exportToCSV = (data) => {
  const csv = [
    Object.keys(data[0]).join(','),
    ...data.map(row => Object.values(row).join(','))
  ].join('\n');
  // Create download link
};
```

---

## Data Privacy & Security

### Row Level Security (RLS)
- Public can insert visitor data (tracking)
- Only admins can read visitor analytics
- Prevents unauthorized data access

### IP Address Handling
- IP addresses are stored for location analysis
- Consider privacy regulations (GDPR, CCPA)
- Optional: Anonymize IP addresses in settings

### User Consent
- Consider adding a privacy notice about tracking
- Respect user privacy preferences
- Follow data protection regulations

---

## Troubleshooting

### Visitor Data Not Showing
1. Ensure database tables are created (run SQL from Step 1)
2. Check that RLS policies are correct
3. Verify visitor tracking is working:
   - Open browser console: `F12` → Network tab
   - Look for POST request to `/api/track-visitor`
   - Check response status (should be 200)

### Analytics Page Shows No Data
- Wait a few minutes for data to accumulate
- Check that you're viewing the correct date range
- Verify you're logged in as an admin user

### Missing Browser/Device Information
- Some browsers block user-agent parsing
- Some devices return limited user-agent info
- Data improves over time as more visitors come

---

## Next Steps

1. ✅ Database tables created
2. ✅ Visitor tracking auto-enabled on all pages
3. ✅ Analytics dashboard built
4. 📊 Monitor visitor data in admin panel
5. 📈 Use insights to optimize your website

Visitor tracking is now live and collecting data!

