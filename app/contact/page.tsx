import type { Metadata } from 'next';
import { ContactView } from '@/components/contact-view';

export const metadata: Metadata = {
  title: 'Contact — Suyitno',
  description:
    'Get in touch with Suyitno for warehouse operations, floor control, logistics coordination, and automation inquiries.',
};

export default function ContactPage() {
  return <ContactView />;
}
