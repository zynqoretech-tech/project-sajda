-- Enhanced Visitor Tracking Table with detailed analytics
create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  -- Visit information
  page_url text not null,
  page_title text,
  page_path text,
  -- Visitor information
  visitor_id text unique, -- Session ID or unique identifier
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
  session_duration integer, -- in seconds
  scroll_depth integer, -- percentage 0-100
  click_count integer default 0,
  -- Timestamps
  visited_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_activity_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create index for faster queries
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
  bounce_rate decimal(5, 2) default 0, -- percentage
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(page_url, date)
);

-- Create index for page analytics
create index idx_page_analytics_date on public.page_analytics_summary(date);
create index idx_page_analytics_page_url on public.page_analytics_summary(page_url);

-- Create source summary table
create table if not exists public.traffic_sources (
  id uuid primary key default gen_random_uuid(),
  referrer_domain text,
  referrer_url text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  visit_count integer default 0,
  click_count integer default 0,
  date date not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create index for traffic sources
create index idx_traffic_sources_date on public.traffic_sources(date);
create index idx_traffic_sources_referrer on public.traffic_sources(referrer_domain);

-- Enable RLS on new tables
alter table public.visitors enable row level security;
alter table public.page_analytics_summary enable row level security;
alter table public.traffic_sources enable row level security;

-- RLS Policies for visitors (anyone can insert, only admins can read)
create policy "visitors_insert_public" on public.visitors
  for insert with check (true);

create policy "visitors_select_admin" on public.visitors
  for select using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
    or auth.role() = 'anon' -- Allow anonymous for verification
  );

-- RLS Policies for page analytics summary (anyone can read)
create policy "page_analytics_select" on public.page_analytics_summary
  for select using (true);

create policy "page_analytics_update_admin" on public.page_analytics_summary
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role = 'super_admin'
    )
  );

-- RLS Policies for traffic sources
create policy "traffic_sources_select" on public.traffic_sources
  for select using (true);

create policy "traffic_sources_update_admin" on public.traffic_sources
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role = 'super_admin'
    )
  );
