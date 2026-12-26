import { createFileRoute } from '@tanstack/react-router';
import { ManagementPage } from '@/components/portal/management';
import { pageHead } from '@/lib/portal';
export const Route = createFileRoute('/content-management')({ head: () => pageHead('Content Management preview', 'Non-production public UI preview. No authentication, saved records or live publishing.', '/content-management'), component: ManagementPage });