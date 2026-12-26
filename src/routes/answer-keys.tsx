import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/answer-keys')({ validateSearch: portalSearch, head: () => pageHead('Answer Keys', 'Browse clearly labelled sample answer keys information. Independent frontend demo; verify actual information on the official authority website.', '/answer-keys'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Answer Keys" hi="उत्तर कुंजी" category="answer-keys" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }