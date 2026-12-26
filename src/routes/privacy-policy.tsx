import { createFileRoute } from '@tanstack/react-router';
import { InformationPage, infoContent } from '@/components/portal/information';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/privacy-policy')({ head: () => pageHead(infoContent['privacy-policy'].title, infoContent['privacy-policy'].description, '/privacy-policy'), component: Page });
function Page() { return <InformationPage kind="privacy-policy" />; }