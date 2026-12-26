import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { CalendarPage } from '@/components/portal/calendar';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/exam-calendar')({ validateSearch: z.object({ month: z.number().optional().catch(0) }), head: () => pageHead('Exam Calendar', 'Explore a demonstration exam calendar. Every event and date is sample data, not an official exam announcement.', '/exam-calendar'), component: Page });
function Page() { const search = Route.useSearch(); const navigate = Route.useNavigate(); const month = Math.max(0, Math.min(11, Math.trunc(search.month ?? 0))); return <CalendarPage month={month} onMonth={month => navigate({ to: '.', search: { month } })} />; }