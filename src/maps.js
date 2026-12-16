const MAPS_SEARCH_BASE = 'https://www.google.com/maps/search/';

export function googleMapsSearchUrl(placeQuery) {
  if (typeof placeQuery !== 'string' || !placeQuery.trim()) {
    throw new TypeError('A non-empty place query is required.');
  }
  const url = new URL(MAPS_SEARCH_BASE);
  url.searchParams.set('api', '1');
  url.searchParams.set('query', `${placeQuery.trim()}, Morocco`);
  return url.href;
}
