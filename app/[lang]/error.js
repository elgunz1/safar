'use client';

import { useParams } from 'next/navigation';

export default function CatalogError({ reset }) {
  const english = useParams().lang === 'en';
  return <main className="wrap section">
    <h1>{english ? 'Safar is temporarily unavailable' : 'Safar hazırda əlçatan deyil'}</h1>
    <p>{english ? 'Please try loading the page again.' : 'Səhifəni yenidən yükləməyə cəhd et.'}</p>
    <button className="button button-dark" type="button" onClick={reset}>{english ? 'Try again' : 'Yenidən cəhd et'}</button>
  </main>;
}
