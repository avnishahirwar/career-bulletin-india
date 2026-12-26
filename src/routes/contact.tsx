import { createFileRoute } from '@tanstack/react-router';
import { InformationPage, infoContent } from '@/components/portal/information';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/contact')({ head: () => pageHead(infoContent['contact'].title, infoContent['contact'].description, '/contact'), component: Page });
function Page() { return <InformationPage kind="contact" />; }