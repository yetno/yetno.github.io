import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SYSTEM_PROJECTS } from '@/lib/portfolio-data';
import { SystemDetailView } from '@/components/system-detail-view';

interface SystemDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SYSTEM_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: SystemDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = SYSTEM_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: 'Project Not Found — Suyitno' };
  }
  return {
    title: `${project.title} — Suyitno`,
    description: project.summary,
  };
}

export default async function SystemDetailPage({
  params,
}: SystemDetailPageProps) {
  const { slug } = await params;
  const project = SYSTEM_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <SystemDetailView project={project} />;
}
