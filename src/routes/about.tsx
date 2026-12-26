import { createFileRoute } from '@tanstack/react-router';
import { InformationPage, infoContent } from '@/components/portal/information';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/about')({ head: () => pageHead(infoContent['about'].title, infoContent['about'].description, '/about'), component: Page });
function Page() { return <InformationPage kind="about" />; }