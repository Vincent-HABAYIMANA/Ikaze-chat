-- Run this ONE time in Supabase: SQL Editor > New query > paste > Run.
-- It is safe to run it again.

-- 1. The table that keeps the messages
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  sender_id  uuid not null,
  username   text not null check (char_length(trim(username)) between 1 and 24),
  content    text not null check (char_length(trim(content)) between 1 and 1000)
);

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- 2. Security: visitors can only READ and ADD messages.
--    They cannot edit or delete. The server sets the time.
alter table public.messages enable row level security;

revoke all on public.messages from anon, authenticated;
grant select on public.messages to anon, authenticated;
grant insert (id, sender_id, username, content)
  on public.messages to anon, authenticated;

drop policy if exists "Anyone can read messages" on public.messages;
create policy "Anyone can read messages"
  on public.messages for select to anon, authenticated using (true);

drop policy if exists "Anyone can send messages" on public.messages;
create policy "Anyone can send messages"
  on public.messages for insert to anon, authenticated with check (true);

-- 3. Turn on live updates for this table
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;
