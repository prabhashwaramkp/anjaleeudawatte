create table public.admins (user_id uuid primary key references auth.users on delete cascade, only_one boolean not null default true unique check (only_one));
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

create table public.categories (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, description text, sort_order int not null default 0);
create table public.tags (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique);
create table public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  excerpt text not null default '', content text not null default '',
  featured_image text, featured_image_alt text,
  category_id uuid not null references public.categories, author_id uuid references auth.users,
  author_name text not null default 'Anjalee Udawatte',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  legal_references jsonb not null default '[]', seo_title text, seo_description text, social_image text,
  published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  search tsvector generated always as (
    setweight(to_tsvector('english', title), 'A') || setweight(to_tsvector('english', excerpt), 'B') ||
    to_tsvector('english', content) || jsonb_to_tsvector('english', legal_references, '["string"]')) stored,
  check (status <> 'published' or published_at is not null),
  check (featured_image is null or coalesce(featured_image_alt, '') <> '')
);
create table public.article_tags (article_id uuid references public.articles on delete cascade, tag_id uuid references public.tags on delete cascade, primary key (article_id, tag_id));
create table public.site_settings (key text primary key, value jsonb not null);
create table public.profiles (id uuid primary key default gen_random_uuid(), full_name text not null, designation text, biography text, qualifications text, portrait_url text, contact jsonb);
create index on public.articles (status, published_at desc);
create index on public.articles (category_id);
create index on public.articles using gin (search);

create function public.touch() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;
create trigger touch before update on public.articles for each row execute function public.touch();

alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
do $$ declare t text; begin
  foreach t in array array['categories','tags','articles','article_tags','site_settings','profiles'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  foreach t in array array['categories','tags','site_settings','profiles'] loop
    execute format('create policy public_read on public.%I for select using (true)', t);
  end loop;
end $$;
create policy public_read on public.articles for select using (status = 'published' and published_at <= now());
create policy public_read on public.article_tags for select using (exists (select 1 from public.articles a where a.id = article_id and a.status = 'published' and a.published_at <= now()));

-- Runs with the caller's rights; filters explicitly so drafts never appear, even for the admin.
create function public.search_articles(q text, category text default null, tag text default null)
returns setof public.articles language sql stable set search_path = '' as $$
  select a.* from public.articles a join public.categories c on c.id = a.category_id
  cross join lateral (select a.search || to_tsvector('english', c.name || ' ' || coalesce((select string_agg(t.name, ' ') from public.article_tags x join public.tags t on t.id = x.tag_id where x.article_id = a.id), '')) as doc) d
  where a.status = 'published' and a.published_at <= now()
    and (coalesce(q, '') = '' or d.doc @@ websearch_to_tsquery('english', q))
    and (category is null or c.slug = category)
    and (tag is null or exists (select 1 from public.article_tags x join public.tags t on t.id = x.tag_id where x.article_id = a.id and t.slug = tag))
  order by ts_rank(d.doc, websearch_to_tsquery('english', coalesce(q, ''))) desc, a.published_at desc
$$;

insert into public.categories (name, slug, sort_order) values ('Civil Law','civil-law',1),('Property Law','property-law',2),('Legal Updates','legal-updates',3),('Case Studies','case-studies',4),('General Legal Knowledge','general-legal-knowledge',5);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('media','media',true,5242880, array['image/jpeg','image/png','image/webp']);
create policy media_admin on storage.objects for all to authenticated using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
