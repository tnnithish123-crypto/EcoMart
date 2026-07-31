-- Run this ONCE in Supabase → SQL Editor → New Query → Run All
-- This is all you need for the pure HTML version

-- 1. contacts table (stores messages from the contact form)
create table if not exists public.contacts (
    id         bigserial primary key,
    name       text not null,
    email      text not null,
    phone      text,
    message    text not null,
    created_at timestamptz default now()
);

-- 2. Allow anyone (even anonymous) to insert a contact message
alter table public.contacts enable row level security;

drop policy if exists "contacts_insert" on public.contacts;
create policy "contacts_insert" on public.contacts
    for insert with check (true);

-- 3. Only you (service role / Supabase dashboard) can read contacts
drop policy if exists "contacts_admin_read" on public.contacts;
create policy "contacts_admin_read" on public.contacts
    for select using (false);   -- block public reads; read via Supabase dashboard

-- Done! Register/Login uses Supabase Auth built-in — no extra tables needed.
-- You can view contact form submissions in:
--   Supabase Dashboard → Table Editor → contacts
