import { searchRequestDetails, SearchSection } from './searchRequestDetails';

const sections: SearchSection[] = [
  {
    key: 'requestHeaders',
    label: 'Request Headers',
    content: '{"Authorization":"Bearer token"}',
  },
  {
    key: 'requestBody',
    label: 'Request Body',
    content: '{"userId":1}',
  },
  {
    key: 'responseBody',
    label: 'Response Body',
    content: '{"userId":1,"owner":{"userId":2}}',
  },
];

test('returns matches grouped by request section', () => {
  const results = searchRequestDetails(sections, 'userId');

  expect(results).toHaveLength(2);
  expect(results[0]).toMatchObject({
    key: 'requestBody',
    count: 1,
  });
  expect(results[1]).toMatchObject({
    key: 'responseBody',
    count: 2,
  });
});

test('matches without case sensitivity', () => {
  const [result] = searchRequestDetails(sections, 'authorization');

  expect(result.label).toBe('Request Headers');
  expect(result.snippet.match).toBe('Authorization');
});

test('trims the query and includes surrounding context', () => {
  const [result] = searchRequestDetails(sections, ' token ');

  expect(result.snippet.before).toContain('Bearer ');
  expect(result.snippet.match).toBe('token');
});

test('returns no results for empty or missing searches', () => {
  expect(searchRequestDetails(sections, '   ')).toEqual([]);
  expect(searchRequestDetails(sections, 'not present')).toEqual([]);
});
