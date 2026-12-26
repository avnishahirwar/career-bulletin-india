import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/admit-cards')({ validateSearch: portalSearch, head: () => pageHead('Admit Cards', 'Browse clearly labelled sample admit cards information. Independent frontend demo; verify actual information on the official authority website.', '/admit-cards'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Admit Cards" hi="प्रवेश पत्र" category="admit-cards" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }