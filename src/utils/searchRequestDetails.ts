export type SearchSection = {
  key: string;
  label: string;
  content: string;
};

export type SearchResult = SearchSection & {
  count: number;
  snippet: {
    before: string;
    match: string;
    after: string;
  };
};

const countMatches = (content: string, query: string) => {
  const normalizedContent = content.toLowerCase();
  const normalizedQuery = query.toLowerCase();
  let count = 0;
  let position = 0;

  while (
    (position = normalizedContent.indexOf(normalizedQuery, position)) >= 0
  ) {
    count += 1;
    position += normalizedQuery.length;
  }

  return count;
};

const compactWhitespace = (value: string) => value.replace(/\s+/g, ' ');

const getMatchSnippet = (content: string, query: string) => {
  const matchIndex = content.toLowerCase().indexOf(query.toLowerCase());
  const contextLength = 70;
  const start = Math.max(0, matchIndex - contextLength);
  const end = Math.min(
    content.length,
    matchIndex + query.length + contextLength
  );

  return {
    before: `${start > 0 ? '…' : ''}${compactWhitespace(
      content.slice(start, matchIndex)
    )}`,
    match: content.slice(matchIndex, matchIndex + query.length),
    after: `${compactWhitespace(
      content.slice(matchIndex + query.length, end)
    )}${end < content.length ? '…' : ''}`,
  };
};

export const searchRequestDetails = (
  sections: SearchSection[],
  query: string
): SearchResult[] => {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) return [];

  return sections.flatMap((section) => {
    const count = countMatches(section.content, normalizedQuery);
    if (count === 0) return [];

    return [
      {
        ...section,
        count,
        snippet: getMatchSnippet(section.content, normalizedQuery),
      },
    ];
  });
};
