insert into public.safar_tours
  (id, region, image, name_az, name_en, desc_az, desc_en, days, price, place_ids, published, is_demo)
values
  ('ismayilli-lahij', 'ismayilli', 'lahij', 'İsmayıllı və Lahıc', 'Ismayilli and Lahij', 'Lahıcın daş küçələri və misgərlik ənənəsi ilə tanışlıq.', 'An introduction to Lahij’s cobbled lanes and coppersmithing tradition.', 1, 59, array['lahij'], true, true),
  ('goygol-lake', 'goygol', 'goygol', 'Göygölə bir günlük səfər', 'A day at Lake Goygol', 'Meşə ilə əhatə olunan dağ gölünü və sahil mənzərələrini kəşf et.', 'Discover the forest-fringed mountain lake and its shoreline views.', 1, 79, array['goygol'], true, true),
  ('shusha-jidir', 'karabakh', 'shusha', 'Şuşa qalası və Cıdır düzü', 'Shusha Fortress and Jidir Plain', 'Şuşanın qala divarları və Cıdır düzünün dağ mənzərələri.', 'Shusha’s fortress walls and mountain views from Jidir Plain.', 1, 89, array['shusha', 'jidir'], true, true)
on conflict (id) do nothing;
