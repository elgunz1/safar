'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { adminContext, createSessionClient } from '../../lib/supabase-server';
import { categories, districts, regions } from '../content';
import { assetIds, catalogTables } from './catalog';

const failure = (message) => ({ message, ok: false });
const success = (message) => ({ message, ok: true });

function field(form, name) {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function acceptedEmail(value) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function signIn(_previous, form) {
  const email = field(form, 'email').toLowerCase();
  const password = form.get('password');
  if (!acceptedEmail(email) || typeof password !== 'string' || !password || password.length > 128) {
    return failure('E-poçt və şifrəni yoxlayıb yenidən cəhd et.');
  }

  const client = await createSessionClient({ writable: true });
  if (!client) return failure('Giriş xidməti hazırda əlçatan deyil.');
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) return failure('Giriş alınmadı. E-poçt təsdiqini və giriş məlumatlarını yoxla.');
  redirect('/admin');
}

export async function activateAdmin(_previous, form) {
  const email = field(form, 'email').toLowerCase();
  const password = form.get('password');
  const configuredEmail = process.env.SAFAR_BOOTSTRAP_EMAIL?.trim().toLowerCase();
  const site = process.env.SAFAR_SITE_URL;
  if (!acceptedEmail(email) || email !== configuredEmail || typeof password !== 'string' ||
      password.length < 12 || password.length > 128) return failure('Dəvət olunan e-poçtu və 12–128 simvolluq şifrəni yoxla.');
  const client = await createSessionClient({ writable: true });
  if (!client) return failure('Giriş xidməti hazırda əlçatan deyil.');
  const { error } = await client.auth.signUp({
    email, password,
    options: site ? { emailRedirectTo: new URL('/admin/auth/confirm', site).href } : undefined,
  });
  if (error) return failure('Təsdiq məktubu göndərilmədi. Bir qədər sonra yenidən cəhd et.');
  return success('E-poçtundakı təsdiq keçidini aç. Sonra bu səhifəyə qayıdıb seçdiyin şifrə ilə daxil ol.');
}

export async function signOut() {
  const client = await createSessionClient({ writable: true });
  if (client) await client.auth.signOut({ scope: 'local' });
  redirect('/admin');
}

export async function saveEntry(kind, _previous, form) {
  const context = await adminContext({ writable: true });
  if (context.status !== 'admin') return failure('Dəyişikliyi saxlamaq üçün admin hesabına daxil ol.');
  if (!Object.hasOwn(catalogTables, kind)) return failure('Məzmun növü seçilməyib.');

  const id = field(form, 'id');
  const version = field(form, 'version');
  const region = field(form, 'region');
  const image = field(form, 'image');
  const details = {
    region, image, name_az: field(form, 'name_az'), name_en: field(form, 'name_en'),
    desc_az: field(form, 'desc_az'), desc_en: field(form, 'desc_en'),
    published: field(form, 'published') === 'on',
  };
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id) || id.length > 60 ||
      !Object.hasOwn(regions, region) || !assetIds.includes(image) ||
      !details.name_az || !details.name_en || !details.desc_az || !details.desc_en ||
      details.name_az.length > 100 || details.name_en.length > 100 ||
      details.desc_az.length > 1000 || details.desc_en.length > 1000) {
    return failure('Kod, bölgə, şəkil, başlıqlar və təsvirləri yoxla.');
  }
  if (kind === 'place') {
    details.district = field(form, 'district') || null;
    details.category = field(form, 'category');
    details.map_query = field(form, 'map_query');
    if (id === 'karabakh' || !Object.hasOwn(categories, details.category) ||
        !details.map_query || details.map_query.length > 180 ||
        (region === 'karabakh' ? !Object.hasOwn(districts, details.district) : details.district !== null)) {
      return failure('Maraq növünü, xəritə ünvanını və bölgəyə uyğun rayon seçimini yoxla.');
    }
  } else {
    const days = field(form, 'days');
    const price = field(form, 'price');
    details.days = Number(days);
    details.price = Number(price);
    details.is_demo = field(form, 'is_demo') === 'on';
    details.place_ids = form.getAll('place_ids').filter((value) => typeof value === 'string');
    if (!/^\d+$/.test(days) || details.days < 1 || details.days > 30 ||
        !/^\d+$/.test(price) || details.price > 100000 ||
        details.place_ids.length < 1 || details.place_ids.length > 12 ||
        new Set(details.place_ids).size !== details.place_ids.length) {
      return failure('Tur üçün 1–30 gün, tam ədədlə qiymət və 1–12 fərqli dayanacaq seç.');
    }
  }

  const table = context.client.from(catalogTables[kind]);
  const operation = version ? table.update(details).eq('id', id).eq('updated_at', version) : table.insert({ id, ...details });
  const { data, error } = await operation.select('updated_at').maybeSingle();
  if (error?.code === '23505') return failure('Bu kodla qeyd artıq var.');
  if (error?.code === '23514' && kind === 'tour') return failure('Turun parametrlərini və dayanacaqlarını yoxla.');
  if (error) return failure('Dəyişiklik saxlanmadı. Sahələri yoxlayıb yenidən cəhd et.');
  if (!data) return failure('Qeyd başqa yerdə dəyişdirilib. Səhifəni yenilə və yenidən cəhd et.');
  revalidatePath('/admin');
  redirect('/admin?saved=catalog#' + (kind === 'place' ? 'places' : 'tours'));
}

export async function saveWhatsApp(_previous, form) {
  const context = await adminContext({ writable: true });
  if (context.status !== 'admin') return failure('Dəyişikliyi saxlamaq üçün admin hesabına daxil ol.');
  const number = field(form, 'whatsapp').replace(/^\+/, '');
  if (number && !/^[1-9][0-9]{6,14}$/.test(number)) return failure('Nömrəni beynəlxalq formatda, boşluqsuz daxil et.');
  const version = field(form, 'version');
  const { data, error } = await context.client.from('safar_settings')
    .update({ whatsapp_number: number || null }).eq('id', true).eq('updated_at', version).select('id').maybeSingle();
  if (error || !data) return failure('Nömrə saxlanmadı. Səhifəni yenilə və yenidən cəhd et.');
  revalidatePath('/admin');
  redirect('/admin?saved=contact#contact');
}
