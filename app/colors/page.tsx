import type { Metadata } from 'next';
import ColorsView from '@/components/ColorsView';
export const metadata: Metadata = { title: 'Colors' };
export default function Page() { return <ColorsView />; }
