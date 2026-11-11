import { test } from 'node:test';
import { deepStrictEqual } from 'node:assert';
import { webMarkdown, webUrls } from '../src/lib/firecrawl-results.ts';

test('reads scraped web results and handles missing web results', () => {
  const result = { web: [
    { url: 'https://example.com/a', markdown: 'First' },
    { markdown: 'Second', metadata: { sourceURL: 'https://example.com/b' } },
    { url: 'https://example.com/c' },
  ] };
  deepStrictEqual(webUrls(result), ['https://example.com/a', 'https://example.com/b', 'https://example.com/c']);
  deepStrictEqual(webMarkdown(result, 1), ['First']);
  deepStrictEqual(webUrls({}), []);
  deepStrictEqual(webMarkdown({}, 5), []);
});
