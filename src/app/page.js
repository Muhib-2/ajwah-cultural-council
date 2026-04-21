import { redirect } from 'next/navigation';

// This page only renders if the middleware fails to redirect / to /en.
// It acts as a safety net by doing the redirect at the page level.
export default function RootPage() {
  redirect('/en');
}
