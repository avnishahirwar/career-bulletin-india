import { createFileRoute } from '@tanstack/react-router';
import { OfficialSourcesPage } from '@/components/portal/information';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/official-websites')({ head: () => pageHead('Official Websites', 'Learn how to verify recruiting authorities. Independent source guide with disabled, unverified link placeholders.', '/official-websites'), component: OfficialSourcesPage });