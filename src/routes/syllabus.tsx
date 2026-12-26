import { createFileRoute } from '@tanstack/react-router';
import { ListingPage } from '@/components/portal/listing';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/syllabus')({ validateSearch: portalSearch, head: () => pageHead('Syllabus', 'Browse clearly labelled sample syllabus information. Independent frontend demo; verify actual information on the official authority website.', '/syllabus'), component: Page });
function Page() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <ListingPage title="Syllabus" hi="पाठ्यक्रम" category="syllabus" filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onClear={() => navigate({ to: '.', search: {} })} />; }