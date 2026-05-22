create table if not exists public.auth_lab_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  email text not null unique,
  password_hash text not null,
  salt text not null,
  created_at timestamptz not null default now()
);

alter table public.auth_lab_users enable row level security;

create policy "Allow demo inserts"
on public.auth_lab_users
for insert
with check (true);

create policy "Allow demo reads"
on public.auth_lab_users
for select
using (true);

insert into public.auth_lab_users (username, email, salt, password_hash)
values
  ('junaid', 'junaid@example.com', 'salt_junaid_2026', 'e783cd145a8b8c27e7354f3ef280f7f45f0cc5561829f9b153cd77c5ce983939'),
  ('sara', 'sara@example.com', 'salt_sara_2026', '382808ab5f0ca285af35e5085ea9e1c9c986939780d0e18d4178ec71c592bc40'),
  ('ali', 'ali@example.com', 'salt_ali_2026', 'd70fc686c297b6b9deeb59506e17cd3152bb6e6b14adf043b5c22fc300dae897'),
  ('maria', 'maria@example.com', 'salt_maria_2026', 'c5b9bdf4d172ffa387ae1745bde9fd8725e6c256b5f57820b4498f378295e890'),
  ('zain', 'zain@example.com', 'salt_zain_2026', 'eca752b415cc90e0d554726d2e0d6b2a05c05cb5ea3ebca8f0ef20587a690ec8')
on conflict (email) do nothing;
