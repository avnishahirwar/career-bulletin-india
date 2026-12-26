import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/scholarships')({ validateSearch: portalSearch, head: () => pageHead('Scholarships', 'Browse clearly labelled sample scholarships information. Independent frontend demo; verify actual information on the official authority website.', '/scholarships'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Scholarships" hi="छात्रवृत्ति" category="scholarships" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }