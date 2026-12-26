import { createFileRoute } from '@tanstack/react-router';
import { InformationPage, infoContent } from '@/components/portal/information';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/disclaimer')({ head: () => pageHead(infoContent['disclaimer'].title, infoContent['disclaimer'].description, '/disclaimer'), component: Page });
function Page() { return <InformationPage kind="disclaimer" />; }