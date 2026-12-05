import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COMPS, slug, pretty, strip } from '@/lib/site';
import ComponentView from '@/components/ComponentView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return COMPS.map((c) => ({ slug: slug(c.n) })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: s } = await params;
  const c = COMPS.find((x) => slug(x.n) === s);
  return c ? { title: pretty(c.n), description: strip(c.s) } : {};
}

export default async function Page({ params }: Props) {
  const { slug: s } = await params;
  const c = COMPS.find((x) => slug(x.n) === s);
  if (!c) notFound();
  return <ComponentView comp={c} />;
}
