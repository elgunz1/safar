import '../style.css';

export const metadata = {
  title: { default: 'Safar — Azərbaycanı kəşf et', template: '%s | Safar' },
  description: 'Azərbaycan üzrə səyahət bələdçisi, tur paketləri və fərdi marşrut planlayıcısı.',
};

export function generateStaticParams() {
  return [{ lang: 'az' }, { lang: 'en' }];
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  return <html lang={lang}><body>{children}</body></html>;
}
