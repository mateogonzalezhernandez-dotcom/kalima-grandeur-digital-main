-- Leads from the public contact form (inserts only from Edge Function with service role)
create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  message text not null
);

comment on table public.contact_submissions is 'Website contact form submissions; written by send-contact-email Edge Function.';

alter table public.contact_submissions enable row level security;

-- No policies for anon/authenticated: only service_role (Edge Function) bypasses RLS.
