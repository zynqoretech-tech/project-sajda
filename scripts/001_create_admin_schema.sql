-- Create admin users profiles table
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'viewer', -- 'super_admin', 'editor', 'viewer'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_ar text not null,
  description_en text,
  description_ar text,
  category text not null,
  image_url text,
  price decimal(10, 2),
  sku text unique,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users(id)
);

-- Create pages table (CMS)
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ar text not null,
  content_en text,
  content_ar text,
  meta_description_en text,
  meta_description_ar text,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users(id)
);

-- Create downloads table
create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_ar text not null,
  description_en text,
  description_ar text,
  file_url text not null,
  category text not null, -- 'catalog', 'guide', 'specification', 'report'
  file_size integer,
  download_count integer default 0,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users(id)
);

-- Create analytics table
create table if not exists public.analytics (
  id uuid primary key default gen_random_uuid(),
  page_url text not null,
  visitor_ip text,
  user_agent text,
  referrer text,
  visited_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create site settings table
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text unique not null,
  setting_value jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_by uuid references auth.users(id)
);

-- Create activity logs table
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  action text not null,
  entity_type text not null, -- 'product', 'page', 'user', 'download', etc.
  entity_id uuid,
  details jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on all tables
alter table public.admin_profiles enable row level security;
alter table public.products enable row level security;
alter table public.pages enable row level security;
alter table public.downloads enable row level security;
alter table public.analytics enable row level security;
alter table public.site_settings enable row level security;
alter table public.activity_logs enable row level security;

-- RLS Policies for admin_profiles
create policy "admin_profiles_select_own" on public.admin_profiles
  for select using (auth.uid() = id);

create policy "admin_profiles_super_admin_select_all" on public.admin_profiles
  for select using (
    exists (
      select 1 from public.admin_profiles where id = auth.uid() and role = 'super_admin'
    )
  );

-- RLS Policies for products
create policy "products_select_all" on public.products
  for select using (true);

create policy "products_insert_editor" on public.products
  for insert with check (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

create policy "products_update_editor" on public.products
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

create policy "products_delete_super_admin" on public.products
  for delete using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role = 'super_admin'
    )
  );

-- RLS Policies for pages
create policy "pages_select_all" on public.pages
  for select using (true);

create policy "pages_insert_editor" on public.pages
  for insert with check (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

create policy "pages_update_editor" on public.pages
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

create policy "pages_delete_super_admin" on public.pages
  for delete using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role = 'super_admin'
    )
  );

-- RLS Policies for downloads
create policy "downloads_select_all" on public.downloads
  for select using (true);

create policy "downloads_insert_editor" on public.downloads
  for insert with check (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

create policy "downloads_update_editor" on public.downloads
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor')
    )
  );

-- RLS Policies for analytics
create policy "analytics_select_admin" on public.analytics
  for select using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor', 'viewer')
    )
  );

create policy "analytics_insert_public" on public.analytics
  for insert with check (true);

-- RLS Policies for site_settings
create policy "site_settings_select_all" on public.site_settings
  for select using (true);

create policy "site_settings_update_super_admin" on public.site_settings
  for update using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role = 'super_admin'
    )
  );

-- RLS Policies for activity_logs
create policy "activity_logs_select_admin" on public.activity_logs
  for select using (
    exists (
      select 1 from public.admin_profiles 
      where id = auth.uid() and role in ('super_admin', 'editor', 'viewer')
    )
  );

create policy "activity_logs_insert_authenticated" on public.activity_logs
  for insert with check (auth.uid() is not null);

-- Create indexes for performance
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_products_created_at on public.products(created_at);
create index if not exists idx_pages_slug on public.pages(slug);
create index if not exists idx_downloads_category on public.downloads(category);
create index if not exists idx_analytics_page_url on public.analytics(page_url);
create index if not exists idx_analytics_visited_at on public.analytics(visited_at);
create index if not exists idx_activity_logs_user_id on public.activity_logs(user_id);
create index if not exists idx_activity_logs_created_at on public.activity_logs(created_at);
