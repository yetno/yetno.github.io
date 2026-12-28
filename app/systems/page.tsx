import type { Metadata } from 'next';
import { SystemsCatalog } from '@/components/systems-catalog';

export const metadata: Metadata = {
  title: 'Systems — Suyitno',
  description:
    'Selected Google Apps Script dashboards, Python & Playwright automation scripts, and data workflows.',
};

export default function SystemsPage() {
  return <SystemsCatalog />;
}
