-- Cluster heads directory & Supabase Storage bucket for head portraits.
-- Stores name, batch, clustername, and photo path across all 11 ACE clusters.

begin;

create table if not exists public.cluster_heads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  batch text not null,
  clustername text not null,
  photo text,
  role text,
  is_current boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint cluster_heads_name_length check (char_length(btrim(name)) between 1 and 120),
  constraint cluster_heads_batch_length check (char_length(btrim(batch)) between 1 and 40),
  constraint cluster_heads_clustername_check check (
    clustername in (
      'Web Development',
      'App Development',
      'AI ML',
      'AI/ML',
      'Cybersecurity',
      'IOT & Embedded Systems',
      'IoT',
      'Competitive Programming',
      'Graphic Designing',
      'Video Editing',
      'Content Writing',
      'OpCon & PR',
      'Networks'
    )
  )
);

create index if not exists idx_cluster_heads_clustername
  on public.cluster_heads (clustername, is_current desc, display_order asc, created_at asc);

alter table public.cluster_heads enable row level security;

revoke all on public.cluster_heads from anon, authenticated;
grant select on public.cluster_heads to anon, authenticated;
grant insert, update, delete on public.cluster_heads to authenticated;

drop policy if exists "Cluster heads public read" on public.cluster_heads;
create policy "Cluster heads public read"
  on public.cluster_heads
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Cluster heads admin insert" on public.cluster_heads;
create policy "Cluster heads admin insert"
  on public.cluster_heads
  for insert
  to authenticated
  with check (
    public.admin_can_manage_cluster(
      case when clustername = 'IOT & Embedded Systems' then 'IoT' else clustername end
    )
  );

drop policy if exists "Cluster heads admin update" on public.cluster_heads;
create policy "Cluster heads admin update"
  on public.cluster_heads
  for update
  to authenticated
  using (
    public.admin_can_manage_cluster(
      case when clustername = 'IOT & Embedded Systems' then 'IoT' else clustername end
    )
  )
  with check (
    public.admin_can_manage_cluster(
      case when clustername = 'IOT & Embedded Systems' then 'IoT' else clustername end
    )
  );

drop policy if exists "Cluster heads admin delete" on public.cluster_heads;
create policy "Cluster heads admin delete"
  on public.cluster_heads
  for delete
  to authenticated
  using (
    public.admin_can_manage_cluster(
      case when clustername = 'IOT & Embedded Systems' then 'IoT' else clustername end
    )
  );

-- Public storage bucket for cluster head photos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cluster-heads',
  'cluster-heads',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Cluster heads bucket public read" on storage.objects;
create policy "Cluster heads bucket public read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'cluster-heads');

drop policy if exists "Cluster heads bucket admin insert" on storage.objects;
create policy "Cluster heads bucket admin insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'cluster-heads' and (select public.is_admin()));

drop policy if exists "Cluster heads bucket admin update" on storage.objects;
create policy "Cluster heads bucket admin update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'cluster-heads' and (select public.is_admin()))
  with check (bucket_id = 'cluster-heads' and (select public.is_admin()));

drop policy if exists "Cluster heads bucket admin delete" on storage.objects;
create policy "Cluster heads bucket admin delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'cluster-heads' and (select public.is_admin()));

notify pgrst, 'reload schema';

commit;
