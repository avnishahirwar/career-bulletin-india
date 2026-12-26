import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/search')({ validateSearch: portalSearch, head: () => pageHead('Search the Bulletin', 'Browse clearly labelled sample search the bulletin information. Independent frontend demo; verify actual information on the official authority website.', '/search'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Search the Bulletin" hi="करियर जानकारी खोजें" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }