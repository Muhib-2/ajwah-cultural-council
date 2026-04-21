// No <html> or <body> here — the root layout (app/layout.js) owns those.
// This layout is a thin wrapper that isolates the admin panel from the locale routes
// (no Header/Footer from the public site).
export const metadata = {
  title: 'Admin Dashboard — Ajwah Cultural Council',
  description: 'Manage website content for Ajwah Cultural Council',
};

export default function AdminLayout({ children }) {
  return <>{children}</>;
}
