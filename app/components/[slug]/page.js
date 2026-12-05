import { notFound } from 'next/navigation';
import { COMPS, slug, pretty, strip } from '@/lib/site';
import ComponentView from '@/components/ComponentView';

export const dynamicParams = false;
export function generateStaticParams() { return COMPS.map((c) => ({ slug: slug(c.n) })); }

export async function generateMetadata({ params }) {
  const { slug: s } = await params; const c = COMPS.find((x) => slug(x.n) === s);
  return c ? { title: pretty(c.n), description: strip(c.s) } : {};
}

export default async function Page({ params }) {
  const { slug: s } = await params;
  if (!COMPS.some((x) => slug(x.n) === s)) notFound();
  return <ComponentView slug={s} />;
}
