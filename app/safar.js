'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, CalendarDays,
  Compass, Download, Globe2, Landmark, MapPin, MessageCircle, Minus, Mountain, Plus, Route, Search, X,
} from 'lucide-react';
import { categories, copy, districts, isKarabakhPage, karabakhRegion, places as prototypePlaces, regionalTravelInfo, regions, tours as prototypeTours } from './content';

const navigation = ['home', 'explore', 'tours', 'planner'];
const prototypeCatalog = { places: prototypePlaces, tours: prototypeTours, phone: '' };
const hasWhatsAppNumber = (phone) => /^[1-9][0-9]{6,14}$/.test(phone);

function searchText(value) {
  return value.toLocaleLowerCase('az').normalize('NFD').replace(/\p{Mark}/gu, '').replaceAll('ı', 'i').replaceAll('ə', 'e').trim();
}

function path(lang, section = 'home', id) {
  return ['/', lang, section === 'home' ? '' : '/' + section, id ? '/' + id : ''].join('');
}

function imageOf(item) {
  return '/images/' + (item.image ?? item.id) + '.webp';
}

function Brand({ lang }) {
  return <Link className="brand" href={path(lang)} aria-label="Safar">
    <span className="brand-icon"><Mountain size={24} strokeWidth={1.7} /></span>
    <span>Safar<span className="brand-period">.</span></span>
  </Link>;
}

function Header({ lang, section, id, t }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="header">
    <div className="wrap header-inner">
      <Brand lang={lang} />
      <button type="button" className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-nav">
        {menuOpen ? <X size={20} /> : <span className="menu-lines" aria-hidden="true" />}{t('menu')}
      </button>
      <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label={t('menu')}>
        {navigation.map((item) => <Link key={item} href={path(lang, item)} onClick={() => setMenuOpen(false)}
          aria-current={item === section ? 'page' : undefined}>{t(item)}</Link>)}
      </nav>
      <div className="language" aria-label={lang === 'az' ? 'Saytın dili' : 'Site language'}>
        <Globe2 size={16} aria-hidden="true" />
        {['az','en'].map((item) => <Link key={item} href={path(item, section, id)} hrefLang={item}
          lang={item} aria-label={copy[item][Number(item === 'en')]} aria-current={lang === item ? 'true' : undefined}>{item.toUpperCase()}</Link>)}
      </div>
    </div>
  </header>;
}

function Footer({ lang, t, phone }) {
  const hasPhone = hasWhatsAppNumber(phone);
  const message = lang === 'az' ? 'Salam, Safar haqqında məlumat almaq istərdim.' : 'Hello, I would like to learn more about Safar.';
  const contact = 'https://wa.me/' + (hasPhone ? phone : '') + '?text=' + encodeURIComponent(message);
  return <footer className="footer"><div className="wrap">
    <div className="footer-main">
      <div><Brand lang={lang} /><p>{t('footerDesc')}</p></div>
      <nav aria-label={lang === 'az' ? 'Alt menyu' : 'Footer navigation'}>
        {navigation.slice(1).map((item) => <Link key={item} href={path(lang,item)}>{t(item)}</Link>)}
      </nav>
    </div>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Safar</span><div>
      <a href={contact} target="_blank" rel="noreferrer">{t('contact')} · WhatsApp{hasPhone ? '' : ' (demo)'}</a>
      <a href="/photo-credits.html">{t('credits')} <ArrowUpRight size={14} /></a>
    </div></div>
  </div></footer>;
}

function PlaceCard({ item, language, lang }) {
  return <Link href={path(lang,'explore',item.id)} className="place-card">
    <img src={imageOf(item)} alt="" loading="lazy" />
    <div className="place-shade" />
    <span className="category">{categories[item.category][language]}</span>
    <div className="place-caption">
      <span><span className="place-region"><MapPin size={14} /> {(districts[item.district] ?? regions[item.region])[language]}</span><strong>{item.name[language]}</strong></span>
      <span className="circle-arrow"><ArrowUpRight size={21} /></span>
    </div>
  </Link>;
}

function TourCard({ item, language, lang, t }) {
  return <article className="tour-card">
    <Link href={path(lang,'tours',item.id)} className="tour-image" aria-label={item.name[language]}>
      <img src={imageOf(item)} alt="" loading="lazy" />
    </Link>
    <div className="tour-body">
      <span className="small-label"><MapPin size={15} /> {regions[item.region][language]}</span>
      <span className="small-label"><CalendarDays size={15} /> {item.days} {t(item.days === 1 ? 'dayUnit' : 'daysUnit')}
        {item.demo !== false && <><span className="tour-dot">·</span> {t('sampleTour')}</>}</span>
      <h3><Link href={path(lang,'tours',item.id)}>{item.name[language]}</Link></h3>
      <p>{item.desc[language]}</p>
      <div className="tour-bottom"><span><strong>{item.price} ₼</strong> / {t('person')}</span><Link className="text-link" href={path(lang,'tours',item.id)}>{t('details')} <ArrowUpRight size={16} /></Link></div>
    </div>
  </article>;
}

function SectionHeading({ title, description, link, linkLabel }) {
  return <div className="section-heading">
    <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {link && <Link href={link} className="text-link section-link">{linkLabel} <ArrowUpRight size={17} /></Link>}
  </div>;
}

function RegionalTravelInfo({ t }) {
  return <aside className="regional-info">
    <p>{t('travelInfo')}</p>
    <a className="text-link" href={regionalTravelInfo} target="_blank" rel="noreferrer">{t('officialTravelInfo')} <ArrowUpRight size={16} /></a>
  </aside>;
}

function Home({ lang, language, t, places, tours, placeById }) {
  return <>
    <section className="hero">
      <img className="hero-photo" src="/images/hero.webp" fetchPriority="high" alt="" />
      <div className="wrap hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span />{t('heroTop')}</p>
          <h1>{t('heroA')}<br /><em>{t('heroB')}</em></h1>
          <p className="hero-desc">{t('heroDesc')}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={path(lang,'planner')}>{t('plan')} <ArrowUpRight size={19} /></Link>
            <Link className="button button-ghost" href={path(lang,'explore')}>{t('discover')} <ArrowRight size={18} /></Link>
          </div>
        </div>
        <Link href={path(lang,'explore',placeById.khinalig ? 'khinalig' : undefined)} className="hero-location"><MapPin size={17} /> {t('heroPlace')}</Link>
      </div>
    </section>
    {places.length > 0 && <section className="wrap section featured-places">
      <SectionHeading title={t('destinations')} description={t('destinationsDesc')} link={path(lang,'explore')} linkLabel={t('allPlaces')} />
      <div className="card-grid">{places.slice(0,3).map((item) => <PlaceCard key={item.id} {...{item,language,lang}} />)}</div>
    </section>}
    <section className="wrap section">
      <div className="region-banner" style={{backgroundImage: 'linear-gradient(90deg, #10251ff5, #10251fab 53%, #10251f37), url("' + imageOf({id:'jidir'}) + '")'}}>
        <div>
          <h2>{t('karabakh')}</h2><p>{t('karabakhDesc')}</p>
          <Link className="button button-primary" href={path(lang,'explore',karabakhRegion)}>{t('exploreKarabakh')} <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </section>
    {tours.length > 0 && <section className="wrap section">
      <SectionHeading title={t('featuredTours')} link={path(lang,'tours')} linkLabel={t('tours')} />
      <div className="card-grid">{tours.map((item) => <TourCard key={item.id} {...{item,language,lang,t}} />)}</div>
    </section>}
    <section className="wrap section plan-section"><div className="plan-banner">
      <div><h2>{t('plannerPromo')}</h2><p>{t('plannerPromoDesc')}</p>
        <Link className="button button-primary" href={path(lang,'planner')}>{t('plan')} <ArrowUpRight size={19} /></Link></div>
      <Route className="plan-mark" strokeWidth={0.7} aria-hidden="true" />
    </div></section>
  </>;
}

function PageHeading({ title, description, icon: Icon }) {
  return <div className="page-heading"><div className="wrap page-heading-inner">
    <div><h1>{title}</h1><p>{description}</p></div>
    <Icon className="page-heading-icon" aria-hidden="true" size={64} strokeWidth={1} />
  </div></div>;
}

function Explore({ t, language, lang, places, curated = false }) {
  const initialRegion = curated ? karabakhRegion : '';
  const [region,setRegion] = useState(initialRegion);
  const [district,setDistrict] = useState('');
  const [interest,setInterest] = useState('');
  const [query,setQuery] = useState('');
  const terms = searchText(query).split(/\s+/).filter(Boolean);
  const results = places.filter((item) => {
    const names = [...item.name, ...regions[item.region], ...(districts[item.district] ?? [])];
    return (!region || region === item.region) && (!district || district === item.district) &&
      (!interest || interest === item.category) && terms.every((term) => searchText(names.join(' ')).includes(term));
  });
  function selectRegion(event) {
    setRegion(event.target.value);
    setDistrict('');
  }
  function reset() {
    setRegion(initialRegion); setDistrict(''); setInterest(''); setQuery('');
  }

  return <>
    <PageHeading title={t(curated ? 'karabakh' : 'explore')} description={t(curated ? 'karabakhDesc' : 'exploreDesc')} icon={Compass} />
    <section className="wrap section">
      {curated && <div className="region-actions">
        <Link href={path(lang,'explore')} className="text-link"><ArrowLeft size={17} /> {t('allPlaces')}</Link>
        <Link href={path(lang,'planner',karabakhRegion)} className="button button-dark">{t('planInRegion')} <ArrowUpRight size={18} /></Link>
      </div>}
      <div className={curated ? 'filter-bar filter-bar-compact' : 'filter-bar'}>
        <label><span>{t('search')}</span><div className="search-input"><Search size={19} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('search')} /></div></label>
        {!curated && <label><span>{t('region')}</span><select value={region} onChange={selectRegion}><option value="">{t('allRegions')}</option>{Object.entries(regions).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}</select></label>}
        <label><span>{t('interest')}</span><select value={interest} onChange={(event) => setInterest(event.target.value)}><option value="">{t('allInterests')}</option>{Object.entries(categories).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}</select></label>
      </div>
      {region === karabakhRegion && <>
        <div className="district-options" role="group" aria-label={t('district')}>
          <button type="button" aria-pressed={!district} onClick={() => setDistrict('')}>{t('allDistricts')}</button>
          {Object.entries(districts).map(([key,names]) => <button key={key} type="button" aria-pressed={district === key} onClick={() => setDistrict(key)}>{names[language]}</button>)}
        </div>
        <RegionalTravelInfo t={t} />
      </>}
      <div className="results-bar">
        <span role="status">{language ? results.length + (results.length === 1 ? ' destination' : ' destinations') : results.length + ' məkan'}</span>
        {(region !== initialRegion || district || interest || query) && <button className="text-link" type="button" onClick={reset}>{t('reset')} <X size={15} /></button>}
      </div>
      {results.length > 0 ? <div className="card-grid">{results.map((item) => <PlaceCard key={item.id} {...{item,language,lang}} />)}</div> :
        <p className="empty">{t('empty')}</p>}
    </section>
  </>;
}

function TourList({ t, language, lang, tours }) {
  const [region,setRegion] = useState('');
  const results = region ? tours.filter((item) => item.region === region) : tours;
  return <>
    <PageHeading title={t('tours')} description={t('toursDesc')} icon={Mountain} />
    <section className="wrap section">
      <div className="filter-bar tour-filter-bar">
        <label>{t('region')}<select value={region} onChange={(event) => setRegion(event.target.value)}>
          <option value="">{t('allRegions')}</option>
          {Object.entries(regions).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}
        </select></label>
        <p role="status">{results.length} {language ? (results.length === 1 ? 'tour' : 'tours') : 'tur'}</p>
      </div>
      {results.length
        ? <div className="card-grid">{results.map((item) => <TourCard key={item.id} {...{item,language,lang,t}} />)}</div>
        : <p className="empty">{t(region ? 'emptyRegionTours' : 'emptyTours')}</p>}
    </section>
  </>;
}

function Detail({ t, language, lang, section, id, placeById, tourById, phone }) {
  const hasPhone = hasWhatsAppNumber(phone);
  const isTour = section === 'tours';
  const item = (isTour ? tourById : placeById)[id];
  const stops = isTour ? item.placeIds.map((placeId) => placeById[placeId]).filter(Boolean) : [];
  const inKarabakh = item.region === karabakhRegion;
  const message = language ? 'Hello, I would like to know more about the ' + item.name[language] + ' tour.' :
    'Salam, “' + item.name[language] + '” turu barədə ətraflı məlumat almaq istərdim.';
  const whatsapp = 'https://wa.me/' + (hasPhone ? phone : '') + '?text=' + encodeURIComponent(message);
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.map ?? '');

  return <article className="wrap section detail">
    <Link className="text-link detail-back" href={path(lang,section,inKarabakh ? karabakhRegion : undefined)}><ArrowLeft size={17} /> {t(inKarabakh ? 'karabakh' : section)}</Link>
    <div className="detail-layout">
      <img className="detail-photo" src={imageOf(item)} alt={item.name[language]} />
      <div className="detail-info">
        <p className="small-label"><MapPin size={17} /> {(districts[item.district] ?? regions[item.region])[language]}</p>
        <h1>{item.name[language]}</h1><p className="detail-desc">{item.desc[language]}</p>
        {isTour ? <>
          <p className="small-label"><CalendarDays size={17} /> {item.days} {t(item.days === 1 ? 'dayUnit' : 'daysUnit')}{item.demo !== false && ' · ' + t('sampleTour')}</p>
          <p className="detail-price"><strong>{item.price} ₼</strong> / {t('person')}</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="button button-dark"><MessageCircle size={19} /> {t('whatsapp')} <ArrowUpRight size={17} /></a>
          {!hasPhone && <p className="demo-note">{t('demoWhatsapp')}</p>}
          {inKarabakh && <RegionalTravelInfo t={t} />}
        </> : <>
          <p className="small-label"><Landmark size={17} /> {categories[item.category][language]}</p>
          <a href={maps} target="_blank" rel="noreferrer" className="button button-dark"><MapPin size={19} /> {t('maps')} <ArrowUpRight size={17} /></a>
          {inKarabakh && <RegionalTravelInfo t={t} />}
        </>}
      </div>
    </div>
    {stops.length > 0 && <section className="detail-stops">
      <SectionHeading title={t('routeStops')} />
      <div className="card-grid">{stops.map((stop) => <PlaceCard key={stop.id} item={stop} {...{language,lang}} />)}</div>
    </section>}
  </article>;
}

function ItineraryDay({ stops, number, onChange, language, lang, t, places, placeById }) {
  const [candidate,setCandidate] = useState('');
  const available = places.filter((item) => !stops.includes(item.id));
  function move(index, offset) {
    const updated = [...stops];
    [updated[index], updated[index + offset]] = [updated[index + offset], updated[index]];
    onChange(updated);
  }
  function add() {
    if (candidate && available.some((item) => item.id === candidate)) {
      onChange([...stops,candidate]);
      setCandidate('');
    }
  }

  return <section className="itinerary-day">
    <h3>{t('day')} {number}</h3>
    {stops.length ? <ol>{stops.map((id,index) => <li key={id}>
      <Link href={path(lang,'explore',id)}><MapPin size={17} />{placeById[id].name[language]}</Link>
      <div className="stop-controls">
        <button type="button" onClick={() => move(index,-1)} disabled={!index} aria-label={t('moveUp')} title={t('moveUp')}><ArrowUp size={15} /></button>
        <button type="button" onClick={() => move(index,1)} disabled={index === stops.length-1} aria-label={t('moveDown')} title={t('moveDown')}><ArrowDown size={15} /></button>
        <button type="button" onClick={() => onChange(stops.filter((stop) => stop !== id))} aria-label={t('remove')} title={t('remove')}><Minus size={16} /></button>
      </div>
    </li>)}</ol> : <p>{t('noStops')}</p>}
    {available.length > 0 && <div className="add-stop">
      <select aria-label={t('chooseStop')} value={candidate} onChange={(event) => setCandidate(event.target.value)}>
        <option value="">{t('chooseStop')}</option>{available.map((item) => <option value={item.id} key={item.id}>{item.name[language]}</option>)}
      </select>
      <button type="button" disabled={!candidate} onClick={add} className="text-link"><Plus size={17} /> {t('add')}</button>
    </div>}
  </section>;
}

function Planner({ lang, language, t, places, placeById, curated = false }) {
  const [region,setRegion] = useState(curated ? karabakhRegion : 'quba');
  const [district,setDistrict] = useState('');
  const [duration,setDuration] = useState(2);
  const [interest,setInterest] = useState('');
  const [plan,setPlan] = useState(null);
  const resultHeading = useRef(null);

  function generate() {
    const matches = places.filter((item) => item.region === region && (!district || district === item.district) &&
      (!interest || item.category === interest));
    const days = Array.from({length:duration}, () => []);
    const daysWithStops = Math.min(duration, matches.length);
    matches.forEach((item,index) => days[Math.floor(index * daysWithStops / matches.length)].push(item.id));
    setPlan({region, district, days, notice: !matches.length ? 'routeEmpty' : matches.length < duration ? 'limited' : ''});
    resultHeading.current?.focus({ preventScroll: true });
    resultHeading.current?.scrollIntoView({ block: 'start' });
  }
  function updateDay(index,stops) {
    setPlan((current) => ({...current, days:current.days.map((day,dayIndex) => dayIndex === index ? stops : day)}));
  }
  const plannedStops = plan?.days.flat() ?? [];
  const plannedRegion = plan && (districts[plan.district] ?? regions[plan.region])[language];
  const requiresTravelInfo = plan && (plan.region === karabakhRegion ||
    plannedStops.some((id) => placeById[id].region === karabakhRegion));
  const planText = plan && [
    'Safar · ' + t('itinerary'), plannedRegion,
    ...plan.days.map((stops,index) => [t('day') + ' ' + (index + 1),
      ...stops.map((id) => '• ' + placeById[id].name[language])].join('\n')),
    ...(requiresTravelInfo ? [t('travelInfo') + '\n' + regionalTravelInfo] : []),
  ].join('\n\n');

  return <>
    <PageHeading title={t('planner')} description={t('plannerDesc')} icon={Route} />
    <div className="wrap section planner-layout">
      <div className="planner-form" role="group" aria-label={t('planner')}>
        <label>{t('region')}<select value={region} onChange={(event) => {setRegion(event.target.value); setDistrict('');}}>{Object.entries(regions).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}</select></label>
        {region === karabakhRegion && <label>{t('district')}<select value={district} onChange={(event) => setDistrict(event.target.value)}>
          <option value="">{t('allDistricts')}</option>{Object.entries(districts).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}
        </select></label>}
        <label>{t('duration')}<select value={duration} onChange={(event) => setDuration(Number(event.target.value))}>{[1,2,3,4,5].map((day) => <option value={day} key={day}>{day} {t(day === 1 ? 'dayUnit' : 'daysUnit')}</option>)}</select></label>
        <label>{t('interest')}<select value={interest} onChange={(event) => setInterest(event.target.value)}><option value="">{t('allInterests')}</option>{Object.entries(categories).map(([key,value]) => <option value={key} key={key}>{value[language]}</option>)}</select></label>
        <button type="button" onClick={generate} className="button button-dark">{t('generate')} <ArrowDownRight size={18} /></button>
      </div>
      <section className="itinerary">
        <div className="itinerary-title"><h2 ref={resultHeading} tabIndex={-1}>{t('itinerary')}</h2>
          {plannedStops.length > 0 && <a className="text-link" download="Safar-itinerary.txt"
            href={'data:text/plain;charset=utf-8,' + encodeURIComponent(planText)}><Download size={17} /> {t('downloadPlan')}</a>}
        </div>
        {plan ? <>
          <p className="small-label"><MapPin size={16} /> {plannedRegion} · {t('routeLabel')}</p>
          {requiresTravelInfo && <RegionalTravelInfo t={t} />}
          {plan.notice && <p className="demo-note" role="status">{t(plan.notice)}</p>}
          {plan.days.map((stops,index) => <ItineraryDay key={index} number={index+1} {...{stops,language,lang,t,places,placeById}} onChange={(updated) => updateDay(index,updated)} />)}
        </> : <div className="empty planner-empty"><Route size={36} strokeWidth={1.2} /><p>{t('plannerEmpty')}</p></div>}
      </section>
    </div>
  </>;
}

export default function Safar({ lang, section, id, catalog = prototypeCatalog }) {
  const language = Number(lang === 'en');
  const t = (key) => copy[key][language];
  const { places, tours, phone } = catalog;
  const placeById = Object.fromEntries(places.map((place) => [place.id, place]));
  const tourById = Object.fromEntries(tours.map((tour) => [tour.id, tour]));
  const props = {lang, language, t, phone, places, tours, placeById, tourById};
  const curated = isKarabakhPage(section, id);
  return <>
    <a className="skip-link" href="#main">{t('skip')}</a>
    <Header key={lang + section} {...props} {...{section,id}} />
    <main id="main">
      {id && !curated ? <Detail {...props} {...{section,id}} /> : {
        home:<Home {...props} />, explore:<Explore {...props} curated={curated} />, tours:<TourList {...props} />, planner:<Planner {...props} curated={curated} />,
      }[section]}
    </main>
    <Footer {...props} />
  </>;
}
