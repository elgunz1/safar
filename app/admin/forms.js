'use client';

import { startTransition, useActionState, useState } from 'react';
import { ArrowDown, ArrowUp, Minus, Plus, Save } from 'lucide-react';
import { categories, districts, regions } from '../content';
import { activateAdmin, saveEntry, saveWhatsApp, signIn } from './actions';
import { assetIds } from './catalog';

function Form({ action, children, className }) {
  const [state, dispatch, pending] = useActionState(action, null);
  function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    startTransition(() => dispatch(values));
  }

  return <form action={dispatch} onSubmit={submit} className={className}>
    {children(pending, state)}
    {state?.message && <p className={state.ok ? 'admin-message success' : 'admin-message'} role={state.ok ? 'status' : 'alert'}>{state.message}</p>}
  </form>;
}

export function CredentialsForm({ activate = false }) {
  return <Form className="admin-fields" action={activate ? activateAdmin : signIn}>
    {(pending) => <>
      <label>E-poçt<input type="email" name="email" autoComplete="username" required maxLength={254} /></label>
      <label>Şifrə<input type="password" name="password" autoComplete={activate ? 'new-password' : 'current-password'}
        required minLength={activate ? 12 : 1} maxLength={128} /></label>
      <button className="button button-dark" type="submit" disabled={pending}>
        {pending ? 'Gözlə…' : activate ? 'Təsdiq məktubu göndər' : 'Daxil ol'}
      </button>
    </>}
  </Form>;
}

function StopPicker({ places, initialIds }) {
  const [ids, setIds] = useState(initialIds);
  const [pick, setPick] = useState('');
  function move(index, offset) {
    const next = [...ids];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    setIds(next);
  }

  return <fieldset className="admin-stops">
    <legend>Tur dayanacaqları</legend>
    <ol>
      {ids.map((id, index) => <li key={id}>
        <input type="hidden" name="place_ids" value={id} />
        <span>{places.find((item) => item.id === id)?.name_az ?? id}</span>
        <div className="stop-controls">
          <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Yuxarı çək"><ArrowUp size={15} /></button>
          <button type="button" onClick={() => move(index, 1)} disabled={index === ids.length - 1} aria-label="Aşağı çək"><ArrowDown size={15} /></button>
          <button type="button" onClick={() => setIds(ids.filter((item) => item !== id))} aria-label="Dayanacağı sil"><Minus size={15} /></button>
        </div>
      </li>)}
    </ol>
    <div className="add-stop">
      <select value={pick} aria-label="Yeni dayanacaq" onChange={(event) => setPick(event.target.value)}>
        <option value="">Məkan seç</option>
        {places.filter((item) => !ids.includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.name_az}</option>)}
      </select>
      <button type="button" className="text-link" disabled={!pick || ids.length >= 12} onClick={() => { setIds([...ids, pick]); setPick(''); }}>
        <Plus size={17} /> Əlavə et
      </button>
    </div>
  </fieldset>;
}

export function CatalogForm({ kind, entry, places = [] }) {
  const [region, setRegion] = useState(entry.region);
  const action = saveEntry.bind(null, kind);
  return <Form className="admin-fields" action={action}>{(pending) => <>
    <input type="hidden" name="version" value={entry.updated_at ?? ''} />
    <div className="admin-grid">
      <label>Keçid kodu<input name="id" defaultValue={entry.id} readOnly={Boolean(entry.id)} required
        pattern="[a-z][a-z0-9]*(?:-[a-z0-9]+)*" maxLength={60} placeholder="meselen-quba" /></label>
      <label>Bölgə<select name="region" value={region} onChange={(event) => setRegion(event.target.value)}>
        {Object.entries(regions).map(([id, [name]]) => <option key={id} value={id}>{name}</option>)}
      </select></label>
      <label>Şəkil<select name="image" defaultValue={entry.image}>
        {assetIds.map((id) => <option key={id} value={id}>{id}</option>)}
      </select></label>
      {kind === 'place' && <>
        <label>Maraq növü<select name="category" defaultValue={entry.category}>
          {Object.entries(categories).map(([id, [name]]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
        {region === 'karabakh' && <label>Şəhər və rayon<select name="district" defaultValue={entry.district ?? ''} required>
          <option value="">Rayon seç</option>
          {Object.entries(districts).map(([id, [name]]) => <option key={id} value={id}>{name}</option>)}
        </select></label>}
        <label>Xəritədə axtarış ünvanı<input name="map_query" defaultValue={entry.map_query} required maxLength={180} /></label>
      </>}
      <label>Başlıq (AZ)<input name="name_az" defaultValue={entry.name_az} required maxLength={100} /></label>
      <label>Başlıq (EN)<input name="name_en" defaultValue={entry.name_en} required maxLength={100} /></label>
      <label>Təsvir (AZ)<textarea name="desc_az" defaultValue={entry.desc_az} required maxLength={1000} rows={3} /></label>
      <label>Təsvir (EN)<textarea name="desc_en" defaultValue={entry.desc_en} required maxLength={1000} rows={3} /></label>
      {kind === 'tour' && <>
        <label>Gün sayı<input name="days" type="number" defaultValue={entry.days} required min={1} max={30} /></label>
        <label>Qiymət (AZN)<input name="price" type="number" defaultValue={entry.price} required min={0} max={100000} /></label>
      </>}
    </div>
    {kind === 'tour' && <>
      <StopPicker places={places} initialIds={entry.place_ids} />
      <label className="admin-checkbox"><input type="checkbox" name="is_demo" defaultChecked={entry.is_demo} /> Nümunə tur kimi göstər</label>
    </>}
    <label className="admin-checkbox"><input type="checkbox" name="published" defaultChecked={entry.published} /> Saytda göstər</label>
    <button type="submit" className="button button-dark" disabled={pending}><Save size={17} /> {pending ? 'Saxlanılır…' : 'Saxla'}</button>
  </>}</Form>;
}

export function WhatsAppForm({ settings }) {
  return <Form action={saveWhatsApp} className="admin-fields">{(pending) => <>
    <input type="hidden" name="version" value={settings.updated_at} />
    <label>WhatsApp biznes nömrəsi<input type="tel" name="whatsapp" defaultValue={settings.whatsapp_number ?? ''}
      placeholder="+994…" maxLength={16} /></label>
    <button type="submit" className="button button-dark" disabled={pending}><Save size={17} /> {pending ? 'Saxlanılır…' : 'Saxla'}</button>
  </>}</Form>;
}
