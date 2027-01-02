import type { Metadata } from 'next';
import { SystemsCatalog } from '@/components/systems-catalog';

export const metadata: Metadata = {
  title: 'Projects & Learning — Suyitno',
  description:
    'Concepts, learning projects, and personal Linux lab experiments by Suyitno (Yitno).',
};

export default function SystemsPage() {
  return <SystemsCatalog />;
}
