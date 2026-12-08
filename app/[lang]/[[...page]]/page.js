import { notFound } from 'next/navigation';
import { readPublicCatalog } from '../../../lib/public-catalog';
import { copy, isKarabakhPage } from '../../content';
import Safar from '../../safar';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { lang, page = [] } = await params;
  const language = Number(lang === 'en');
  const [section, id] = page;
  if (isKarabakhPage(section, id)) return { title: copy.karabakh[language] };
  const catalog = id ? await readPublicCatalog() : null;
  const entries = catalog && (section === 'explore' ? catalog.places : catalog.tours);
  const item = entries?.find((entry) => entry.id === id);
  return { title: item?.name[language] ?? (section ? copy[section]?.[language] : null) ?? (language ? 'Safar — Explore Azerbaijan' : 'Safar — Azərbaycanı kəşf et') };
}

export default async function Page({ params }) {
  const { lang, page = [] } = await params;
  const [section = 'home', id] = page;
  if (!['az','en'].includes(lang) || !['home','explore','tours','planner'].includes(section) || page.length > 2) notFound();

  const catalog = await readPublicCatalog();
  const items = section === 'explore' ? catalog.places : section === 'tours' ? catalog.tours : [];
  if (id && !isKarabakhPage(section, id) && !items.some((item) => item.id === id)) notFound();
  return <Safar lang={lang} section={section} id={id} catalog={catalog} />;
}
