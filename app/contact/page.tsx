import type { Metadata } from 'next';
import { ContactView } from '@/components/contact-view';

export const metadata: Metadata = {
  title: 'Contact — Suyitno',
  description:
    'Get in touch with Suyitno for logistics operations, Python & Google Apps Script automation, and data pipeline projects.',
};

export default function ContactPage() {
  return <ContactView />;
}
