-- Run this script once in your Supabase SQL Editor
-- Project ID: aqsruphlundreztriscq

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) <= 254 and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  service text not null check (char_length(trim(service)) between 2 and 120),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  source text not null default 'website-contact-section' check (source in ('website-contact-section', 'website-modal')),
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Allow public website visitors to submit inquiries (insert-only, no read access)
drop policy if exists "Allow public inquiry submissions" on public.inquiries;
create policy "Allow public inquiry submissions"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) >= 2
    and char_length(trim(email)) >= 5
    and char_length(trim(message)) >= 10
  );

-- Allow only authenticated dashboard users to view inquiries
drop policy if exists "Allow authenticated users to read inquiries" on public.inquiries;
create policy "Allow authenticated users to read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);
