import { describe, it, expect } from 'vitest';
import { filterRecords, records } from '@/lib/portal';
describe('Portal frontend rules', () => {
 it('searches across all categories including Hindi text', () => { expect(filterRecords(records, { q: 'स्नातक' }).some(r => r.category === 'results')).toBe(true); expect(filterRecords(records, { q: 'Technical' }).some(r => r.category === 'admissions')).toBe(true); });
 it('combines department, state, qualification and job-type filters', () => { expect(filterRecords(records.filter(r => r.category === 'latest-jobs'), { department: 'Engineering', state: 'Madhya Pradesh', qualification: 'Diploma', type: 'Full-time' }).map(r => r.id)).toEqual(['technical-assistant']); });
 it('filters notice categories independently', () => { expect(filterRecords(records, { category: 'admit-cards' }).map(r => r.id).sort()).toEqual(['clerk-admit', 'graduate-admit']); });
 it('sorts sample deadlines newest and oldest and titles alphabetically', () => { const items = records.filter(r => r.category === 'latest-jobs'); expect(filterRecords(items, { sort: 'oldest' })[0]?.id).toBe('graduate-recruitment'); expect(filterRecords(items, { sort: 'newest' })[0]?.id).toBe('research-trainee'); expect(filterRecords(items, { sort: 'title' })[0]?.id).toBe('graduate-recruitment'); });
 it('returns empty results for unmatched searches', () => { expect(filterRecords(records, { q: 'nonexistent-keyword' })).toEqual([]); });
});