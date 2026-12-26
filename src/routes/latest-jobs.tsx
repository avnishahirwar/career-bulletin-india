import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/latest-jobs')({ validateSearch: portalSearch, head: () => pageHead('Latest Jobs', 'Browse clearly labelled sample latest jobs information. Independent frontend demo; verify actual information on the official authority website.', '/latest-jobs'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Latest Jobs" hi="नवीनतम नौकरियाँ" category="latest-jobs" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }