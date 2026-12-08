import { ChevronDown, Compass, LogOut, MapPin, MessageCircle, Mountain, Plus, Route } from 'lucide-react';
import { adminContext } from '../../lib/supabase-server';
import { signOut } from './actions';
import { newEntry } from './catalog';
import { CatalogForm, CredentialsForm, WhatsAppForm } from './forms';

export const dynamic = 'force-dynamic';

function Mark() {
  return <div className="admin-mark"><span className="brand-icon"><Mountain size={22} strokeWidth={1.7} /></span><span>Safar</span></div>;
}

function SignOut() {
  return <form action={signOut}><button className="button admin-quiet" type="submit"><LogOut size={16} /> Çıxış</button></form>;
}

function Login({ status, confirmation }) {
  const canActivate = Boolean(process.env.SAFAR_BOOTSTRAP_EMAIL);
  return <main className="admin-login">
    <div className="admin-login-card">
      <Mark />
      <h1>Admin paneli</h1>
      {status === 'signed-out' && <>
        <p>Məkanları və tur paketlərini idarə etmək üçün daxil ol.</p>
        {confirmation === 'failed' && <p className="admin-message" role="alert">E-poçt təsdiqi tamamlanmadı. Təsdiq linkini hesabı açdığın brauzerdən yoxla.</p>}
        <CredentialsForm />
        {canActivate && <details className="admin-activate">
          <summary>İlk giriş üçün hesabı aktivləşdir</summary><CredentialsForm activate />
        </details>}
      </>}
      {status === 'denied' && <><p>Bu hesab üçün admin icazəsi yoxdur.</p><SignOut /></>}
      {status === 'unavailable' && <><p>Admin icazəsi yoxlanılmadı. Bir qədər sonra yenidən cəhd et.</p><SignOut /></>}
      {status === 'unconfigured' && <p>Admin giriş xidməti hələ qoşulmayıb.</p>}
    </div>
  </main>;
}

function CatalogSection({ kind, items, places }) {
  const isPlace = kind === 'place';
  const title = isPlace ? 'Məkanlar' : 'Tur paketləri';
  const id = isPlace ? 'places' : 'tours';
  const Icon = isPlace ? MapPin : Route;
  return <section className="admin-section" id={id}>
    <div className="admin-section-title"><Icon size={23} /><h2>{title}</h2><span>{items.length}</span></div>
    <details className="admin-entry admin-new">
      <summary><Plus size={19} /> {isPlace ? 'Yeni məkan' : 'Yeni tur paketi'} <ChevronDown className="expand" size={18} /></summary>
      <CatalogForm kind={kind} entry={newEntry} places={places} />
    </details>
    {items.map((entry) => <details className="admin-entry" key={entry.id + entry.updated_at}>
      <summary><span>{entry.name_az}</span><span className={entry.published ? 'admin-state published' : 'admin-state'}>{entry.published ? 'Saytda görünür' : 'Qaralama'}</span><ChevronDown className="expand" size={18} /></summary>
      <CatalogForm kind={kind} entry={entry} places={places} />
    </details>)}
  </section>;
}

export default async function AdminPage({ searchParams }) {
  const query = await searchParams;
  const { client, status, email } = await adminContext();
  if (status !== 'admin') return <Login status={status} confirmation={query.confirmation} />;

  const [places, tours, settings] = await Promise.all([
    client.from('safar_places').select('*').order('name_az'),
    client.from('safar_tours').select('*').order('name_az'),
    client.from('safar_settings').select('whatsapp_number, updated_at').eq('id', true).single(),
  ]);
  if (places.error || tours.error || settings.error) return <Login status="unavailable" />;

  return <>
    <header className="admin-header"><div className="wrap"><Mark /><SignOut /></div></header>
    <main className="wrap admin-dashboard">
      <div className="admin-intro"><div><h1>Admin paneli</h1><p>{email}</p></div><Compass size={51} strokeWidth={1.1} aria-hidden="true" /></div>
      <nav className="admin-nav" aria-label="Panel bölmələri">
        <a href="#places">Məkanlar</a><a href="#tours">Tur paketləri</a><a href="#contact">Əlaqə</a>
      </nav>
      {query.saved === 'catalog' && <p className="admin-message success" role="status">Dəyişiklik saxlanıldı.</p>}
      {query.saved === 'contact' && <p className="admin-message success" role="status">Əlaqə məlumatı saxlanıldı.</p>}
      <div className="admin-catalog">
        <CatalogSection kind="place" items={places.data} />
        <CatalogSection kind="tour" items={tours.data} places={places.data} />
      </div>
      <section id="contact" className="admin-section admin-settings">
        <div className="admin-section-title"><MessageCircle size={23} /><h2>Əlaqə</h2></div>
        <WhatsAppForm key={settings.data.updated_at} settings={settings.data} />
      </section>
    </main>
  </>;
}
