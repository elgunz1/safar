create table public.safar_admins (
  email text primary key check (email = lower(btrim(email)) and length(email) between 3 and 254)
);

create table public.safar_places (
  id text primary key check (id ~ '^[a-z][a-z0-9]*(-[a-z0-9]+)*$' and length(id) <= 60 and id <> 'karabakh'),
  region text not null check (region in ('quba', 'sheki', 'baku', 'ismayilli', 'goygol', 'karabakh')),
  district text check (district in ('shusha', 'lachin', 'fuzuli', 'aghdam')),
  category text not null check (category in ('nature', 'culture')),
  image text not null check (image ~ '^[a-z][a-z0-9]*(-[a-z0-9]+)*$' and length(image) <= 60),
  name_az text not null check (length(btrim(name_az)) between 1 and 100),
  name_en text not null check (length(btrim(name_en)) between 1 and 100),
  desc_az text not null check (length(btrim(desc_az)) between 1 and 1000),
  desc_en text not null check (length(btrim(desc_en)) between 1 and 1000),
  map_query text not null check (length(btrim(map_query)) between 1 and 180),
  published boolean not null default false,
  updated_at timestamptz not null default now(),
  check ((region = 'karabakh') = (district is not null))
);

create table public.safar_tours (
  id text primary key check (id ~ '^[a-z][a-z0-9]*(-[a-z0-9]+)*$' and length(id) <= 60),
  region text not null check (region in ('quba', 'sheki', 'baku', 'ismayilli', 'goygol', 'karabakh')),
  image text not null check (image ~ '^[a-z][a-z0-9]*(-[a-z0-9]+)*$' and length(image) <= 60),
  name_az text not null check (length(btrim(name_az)) between 1 and 100),
  name_en text not null check (length(btrim(name_en)) between 1 and 100),
  desc_az text not null check (length(btrim(desc_az)) between 1 and 1000),
  desc_en text not null check (length(btrim(desc_en)) between 1 and 1000),
  days integer not null check (days between 1 and 30),
  price integer not null check (price between 0 and 100000),
  place_ids text[] not null check (cardinality(place_ids) between 1 and 12),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.safar_settings (
  id boolean primary key default true check (id),
  whatsapp_number text check (whatsapp_number ~ '^[1-9][0-9]{6,14}$'),
  updated_at timestamptz not null default now()
);

insert into public.safar_settings (id) values (true);

alter table public.safar_admins enable row level security;
alter table public.safar_places enable row level security;
alter table public.safar_tours enable row level security;
alter table public.safar_settings enable row level security;

revoke all on public.safar_admins, public.safar_places, public.safar_tours, public.safar_settings from public, anon, authenticated;

grant select on public.safar_admins to authenticated;
grant select on public.safar_places, public.safar_tours, public.safar_settings to anon, authenticated;
grant insert on public.safar_places, public.safar_tours to authenticated;
grant update (region, district, category, image, name_az, name_en, desc_az, desc_en, map_query, published)
  on public.safar_places to authenticated;
grant update (region, image, name_az, name_en, desc_az, desc_en, days, price, place_ids, published)
  on public.safar_tours to authenticated;
grant update (whatsapp_number) on public.safar_settings to authenticated;

create policy safar_admin_membership on public.safar_admins for select to authenticated
  using ((select auth.uid()) is not null and email = lower((select auth.jwt()) ->> 'email'));

create policy safar_places_public on public.safar_places for select to anon, authenticated
  using (published);
create policy safar_places_admin_read on public.safar_places for select to authenticated
  using (exists (select 1 from public.safar_admins));
create policy safar_places_admin_insert on public.safar_places for insert to authenticated
  with check (exists (select 1 from public.safar_admins));
create policy safar_places_admin_update on public.safar_places for update to authenticated
  using (exists (select 1 from public.safar_admins))
  with check (exists (select 1 from public.safar_admins));

create policy safar_tours_public on public.safar_tours for select to anon, authenticated
  using (published);
create policy safar_tours_admin_read on public.safar_tours for select to authenticated
  using (exists (select 1 from public.safar_admins));
create policy safar_tours_admin_insert on public.safar_tours for insert to authenticated
  with check (exists (select 1 from public.safar_admins));
create policy safar_tours_admin_update on public.safar_tours for update to authenticated
  using (exists (select 1 from public.safar_admins))
  with check (exists (select 1 from public.safar_admins));

create policy safar_settings_public on public.safar_settings for select to anon, authenticated
  using (true);
create policy safar_settings_admin_update on public.safar_settings for update to authenticated
  using (exists (select 1 from public.safar_admins))
  with check (exists (select 1 from public.safar_admins));

create function public.safar_set_updated_at() returns trigger
  language plpgsql set search_path = ''
  as $$
  begin
    new.updated_at := clock_timestamp();
    return new;
  end;
  $$;

revoke all on function public.safar_set_updated_at() from public, anon, authenticated;

create trigger safar_places_set_updated_at before update on public.safar_places
  for each row execute function public.safar_set_updated_at();
create trigger safar_tours_set_updated_at before update on public.safar_tours
  for each row execute function public.safar_set_updated_at();
create trigger safar_settings_set_updated_at before update on public.safar_settings
  for each row execute function public.safar_set_updated_at();

create function public.safar_validate_tour_stops() returns trigger
  language plpgsql set search_path = ''
  as $$
  begin
    if (select count(distinct stop) from unnest(new.place_ids) as stop) <> cardinality(new.place_ids)
      or exists (select 1 from unnest(new.place_ids) as stop
        where not exists (select 1 from public.safar_places as place where place.id = stop)) then
      raise check_violation using message = 'Tour stops must be unique existing places';
    end if;
    return new;
  end;
  $$;

revoke all on function public.safar_validate_tour_stops() from public, anon, authenticated;

create trigger safar_tours_validate_stops before insert or update of place_ids on public.safar_tours
  for each row execute function public.safar_validate_tour_stops();

-- Preserve the approved prototype catalog as the starting dataset.
insert into public.safar_places (id, region, district, category, image, name_az, name_en, desc_az, desc_en, map_query, published) values
('khinalig', 'quba', null, 'nature', 'khinalig', 'Xınalıq', 'Khinalig', 'Qafqazın yamaclarında daş evlər və geniş dağ mənzərələri.', 'Stone houses and sweeping mountain views in the Caucasus.', 'Khinalug, Quba, Azerbaijan', true),
('sheki', 'sheki', null, 'culture', 'sheki', 'Şəki Xan Sarayı', 'Palace of the Sheki Khans', 'Şəbəkə pəncərələri və rəngli divar naxışları ilə tanınan saray.', 'A palace known for its intricate stained glass and painted walls.', 'Palace of the Sheki Khans, Azerbaijan', true),
('baku', 'baku', null, 'culture', 'baku', 'İçərişəhər', 'Baku Old City', 'Qız qalasının ətrafında daş küçələri və tarixi həyətləri gəz.', 'Explore stone lanes and historic courtyards around the Maiden Tower.', 'Icherisheher, Baku, Azerbaijan', true),
('lahij', 'ismayilli', null, 'culture', 'lahij', 'Lahıc', 'Lahij', 'Daş döşənmiş küçələrdə misgərlik emalatxanalarını kəşf et.', 'Discover coppersmith workshops along cobbled streets.', 'Lahij, Ismayilli, Azerbaijan', true),
('goygol', 'goygol', null, 'nature', 'goygol', 'Göygöl', 'Lake Goygol', 'Meşə ilə əhatə olunan dağ gölünün mənzərəsini seyr et.', 'Take in the views of a mountain lake surrounded by forest.', 'Lake Goygol, Azerbaijan', true),
('gobustan', 'baku', null, 'culture', 'gobustan', 'Qobustan', 'Gobustan', 'Qayaüstü təsvirlər sərt qayalı landşaftın arasında yerləşir.', 'Rock carvings sit among the rugged boulders of Gobustan.', 'Gobustan Rock Art Cultural Landscape, Azerbaijan', true),
('highlands', 'quba', null, 'nature', 'hero', 'Xınalıq ətrafı', 'Khinalig highlands', 'Xınalıq ətrafındakı dağ yolları və açıq panoramalar.', 'Mountain roads and open panoramas around Khinalig.', 'Khinalug, Quba, Azerbaijan', true),
('jidir', 'karabakh', 'shusha', 'nature', 'jidir', 'Cıdır düzü', 'Jidir Plain', 'Şuşanın kənarındakı yaylaqdan Daşaltı dərəsinin meşəli yamacları görünür.', 'The plateau on the edge of Shusha looks out over the wooded slopes of the Dashalti valley.', 'Jidir Duzu, Shusha, Azerbaijan', true),
('shusha', 'karabakh', 'shusha', 'culture', 'shusha', 'Şuşa qalası', 'Shusha Fortress', 'Şuşanın qala divarları və Gəncə qapısı şəhərin tarixi girişini göstərir.', 'The fortress walls and Ganja Gate mark a historic entrance to Shusha.', 'Ganja Gate, Shusha Fortress, Azerbaijan', true),
('lachin', 'karabakh', 'lachin', 'nature', 'lachin', 'Laçın mənzərəsi', 'Lachin panorama', 'Dağ yamaclarına yayılan Laçın şəhərinin panoraması.', 'A panorama of Lachin, a town spread across the mountain slopes.', 'Lachin, Azerbaijan', true),
('fuzuli', 'karabakh', 'fuzuli', 'culture', 'fuzuli', 'Qarğabazar karvansarası', 'Garghabazar Caravanserai', 'Füzuli rayonunun Qarğabazar kəndində yerləşən tarixi daş karvansara.', 'A historic stone caravanserai in the village of Garghabazar in Fuzuli District.', 'Garghabazar Caravanserai, Fuzuli, Azerbaijan', true),
('aghdam', 'karabakh', 'aghdam', 'culture', 'aghdam', 'Ağdam Cümə məscidi', 'Aghdam Juma Mosque', 'Ağdamın memarlıq irsindən, iki minarəli tarixi Cümə məscidi.', 'A historic mosque with twin minarets and a landmark of Aghdam’s architectural heritage.', 'Aghdam Juma Mosque, Azerbaijan', true);

insert into public.safar_tours (id, region, image, name_az, name_en, desc_az, desc_en, days, price, place_ids, published) values
('caucasus', 'quba', 'khinalig', 'Quba və Xınalıq', 'Quba and Khinalig', 'Dağ yolları, Xınalıq kəndi və panoramik dayanacaqlar.', 'Mountain roads, Khinalig village and scenic stops.', 1, 65, array['khinalig', 'highlands'], true),
('silk-road', 'sheki', 'sheki', 'Şəki və Lahıc', 'Sheki and Lahij', 'Şəkinin memarlığı və Lahıcın misgərlik ənənəsi.', 'Sheki’s architecture and Lahij’s coppersmithing tradition.', 2, 145, array['sheki', 'lahij'], true),
('baku-gobustan', 'baku', 'baku', 'Bakı və Qobustan', 'Baku and Gobustan', 'İçərişəhərin daş küçələri və Qobustanın qayaüstü təsvirləri.', 'The stone lanes of the Old City and the rock art of Gobustan.', 1, 75, array['baku', 'gobustan'], true);
