import { createClient } from '@supabase/supabase-js';
import { cache } from 'react';
import { places, tours } from '../app/content';
import { configuredSupabase } from './supabase-server';

function reorder(entries, original) {
  const position = new Map(original.map(({ id }, index) => [id, index]));
  return entries.sort((first, second) =>
    (position.get(first.id) ?? original.length) - (position.get(second.id) ?? original.length) ||
    first.id.localeCompare(second.id));
}

const names = (row) => [row.name_az, row.name_en];
const descriptions = (row) => [row.desc_az, row.desc_en];

export const readPublicCatalog = cache(async () => {
  const settings = configuredSupabase();
  if (!settings) return { places, tours, phone: process.env.NEXT_PUBLIC_SAFAR_WHATSAPP_NUMBER?.trim() ?? '' };

  const client = createClient(settings.url, settings.key, { auth: { persistSession: false } });
  const [placeRows, tourRows, contact] = await Promise.all([
    client.from('safar_places').select('id, region, district, category, image, name_az, name_en, desc_az, desc_en, map_query').eq('published', true),
    client.from('safar_tours').select('id, region, image, name_az, name_en, desc_az, desc_en, days, price, place_ids, is_demo').eq('published', true),
    client.from('safar_settings').select('whatsapp_number').eq('id', true).single(),
  ]);
  if (placeRows.error || tourRows.error || contact.error) throw new Error('Unable to load Safar’s public catalog');

  return {
    places: reorder(placeRows.data.map((row) => ({
      id: row.id, region: row.region, district: row.district, category: row.category, image: row.image,
      name: names(row), desc: descriptions(row), map: row.map_query,
    })), places),
    tours: reorder(tourRows.data.map((row) => ({
      id: row.id, region: row.region, image: row.image, name: names(row), desc: descriptions(row),
      days: row.days, price: row.price, placeIds: row.place_ids, demo: row.is_demo,
    })), tours),
    phone: contact.data.whatsapp_number ?? '',
  };
});
