-- profiles
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text unique,
  role text default 'buyer',
  age_verified boolean default false,
  created_at timestamptz default now()
);

-- stores
create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id),
  name text not null,
  slug text unique not null,
  description text,
  logo_url text,
  banner_url text,
  address text,
  city text default 'Miami',
  state text default 'FL',
  zip text,
  phone text,
  email text,
  instagram_url text,
  status text default 'pending',
  subscription_tier text default 'free',
  transaction_fee_rate numeric default 0.05,
  is_featured boolean default false,
  fulfillment_pickup boolean default true,
  fulfillment_delivery boolean default false,
  fulfillment_shipping boolean default false,
  created_at timestamptz default now()
);

-- categories
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null
);

-- products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references public.stores(id) on delete cascade,
  category_id uuid references public.categories(id),
  name text not null,
  slug text not null,
  description text,
  price numeric not null,
  compare_at_price numeric,
  inventory_count integer default 0,
  is_available boolean default true,
  images text[],
  coa_url text,
  thc_percentage numeric,
  cbd_percentage numeric,
  strain_type text,
  weight_grams numeric,
  status text default 'active',
  view_count integer default 0,
  created_at timestamptz default now(),
  unique(store_id, slug)
);

-- orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid references public.profiles(id),
  store_id uuid references public.stores(id),
  status text default 'pending',
  subtotal numeric not null,
  platform_fee numeric not null,
  total numeric not null,
  shipping_address jsonb,
  fulfillment_type text,
  notes text,
  created_at timestamptz default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  quantity integer not null,
  unit_price numeric not null,
  total_price numeric not null
);

-- RLS
alter table public.stores enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

create policy "Public can view active stores"
  on public.stores for select using (status = 'active');

create policy "Public can view active products"
  on public.products for select using (status = 'active');

create policy "Sellers manage own store"
  on public.stores for all
  using (owner_id = auth.uid());

create policy "Sellers manage own products"
  on public.products for all
  using (store_id in (
    select id from public.stores where owner_id = auth.uid()
  ));

create policy "Buyers see own orders"
  on public.orders for select
  using (buyer_id = auth.uid());
