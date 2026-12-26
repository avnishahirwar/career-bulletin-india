import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/admissions')({ validateSearch: portalSearch, head: () => pageHead('Admissions', 'Browse clearly labelled sample admissions information. Independent frontend demo; verify actual information on the official authority website.', '/admissions'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Admissions" hi="प्रवेश" category="admissions" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }