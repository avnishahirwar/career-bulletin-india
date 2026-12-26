import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/results')({ validateSearch: portalSearch, head: () => pageHead('Results', 'Browse clearly labelled sample results information. Independent frontend demo; verify actual information on the official authority website.', '/results'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Results" hi="परिणाम" category="results" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }