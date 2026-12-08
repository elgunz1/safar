import { places } from '../content';

export const assetIds = [...new Set(places.map(({ id, image }) => image ?? id))];
export const catalogTables = { place: 'safar_places', tour: 'safar_tours' };

export const newEntry = {
  id: '', region: 'quba', district: '', category: 'nature', image: 'hero',
  name_az: '', name_en: '', desc_az: '', desc_en: '', map_query: '',
  days: 1, price: 0, place_ids: [], published: false,
};
