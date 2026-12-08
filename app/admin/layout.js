import '../style.css';
import './admin.css';

export const metadata = {
  title: 'Safar Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <html lang="az"><body className="admin-body">{children}</body></html>;
}
