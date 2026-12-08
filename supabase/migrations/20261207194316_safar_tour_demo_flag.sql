alter table public.safar_tours add column is_demo boolean not null default false;
update public.safar_tours set is_demo = true where id in ('caucasus','silk-road','baku-gobustan');
grant update (is_demo) on public.safar_tours to authenticated;
