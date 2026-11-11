import type { SearchData } from '@mendable/firecrawl-js';

export function webUrls(result: SearchData): string[] {
  return (result.web ?? []).flatMap(item => {
    const url = 'url' in item ? item.url : item.metadata?.sourceURL;
    return url ? [url] : [];
  });
}

export function webMarkdown(result: SearchData, limit: number): string[] {
  return (result.web ?? []).slice(0, limit).flatMap(item =>
    'markdown' in item && item.markdown ? [item.markdown] : [],
  );
}
