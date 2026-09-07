import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import RequestDetailsSearch from './RequestDetailsSearch';

jest.mock('./images/search.png', () => ({ uri: '' }));

const sections = [
  {
    key: 'requestHeaders',
    label: 'Request Headers',
    content: '{"userId":"request-user"}',
  },
  {
    key: 'responseBody',
    label: 'Response Body',
    content: '{"userId":"response-user"}',
  },
];

test('shows matching sections and occurrence counts', () => {
  const { getByTestId, getByText } = render(
    <RequestDetailsSearch sections={sections} />
  );

  fireEvent.changeText(getByTestId('request-details-search'), 'userId');

  expect(getByText('2 matches in 2 sections')).toBeTruthy();
  expect(
    getByTestId('request-details-search-result-requestHeaders')
  ).toBeTruthy();
  expect(
    getByTestId('request-details-search-result-responseBody')
  ).toBeTruthy();
});

test('shows an empty result and clears the query', () => {
  const { getByLabelText, getByTestId, getByText, queryByText } = render(
    <RequestDetailsSearch sections={sections} />
  );
  const input = getByTestId('request-details-search');

  fireEvent.changeText(input, 'missing');
  expect(getByText('No matches for “missing”')).toBeTruthy();

  fireEvent.press(getByLabelText('Clear search'));
  expect(input.props.value).toBe('');
  expect(queryByText('No matches for “missing”')).toBeNull();
});
