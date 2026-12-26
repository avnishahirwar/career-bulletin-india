import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/portal/home';
import { portalSearch } from '@/lib/portal-search';
import { pageHead, type Filters } from '@/lib/portal';
export const Route = createFileRoute('/')({ validateSearch: portalSearch, head: () => pageHead('Government careers, a clearer path', 'Explore an independent India government jobs and exam portal. Frontend preview with clearly labelled sample notices, results and exam information.', '/'), component: Home });
function Home() { const filters = Route.useSearch(); const navigate = Route.useNavigate(); return <HomePage filters={filters} onChange={(key: keyof Filters, value: string) => navigate({ to: '.', search: prev => ({ ...prev, [key]: value || undefined }) })} onSearch={q => navigate({ to: '/search', search: { q: q || undefined } })} />; }