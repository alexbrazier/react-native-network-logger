import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Theme, useTheme, useThemedStyles } from '../theme';
import {
  searchRequestDetails,
  SearchSection,
} from '../utils/searchRequestDetails';
import Icon from './Icon';

type Props = {
  sections: SearchSection[];
};

const RequestDetailsSearch: React.FC<Props> = ({ sections }) => {
  const [query, setQuery] = useState('');
  const styles = useThemedStyles(themedStyles);
  const theme = useTheme();
  const normalizedQuery = query.trim();
  const results = useMemo(
    () => searchRequestDetails(sections, query),
    [query, sections]
  );
  const totalMatches = results.reduce(
    (total, result) => total + result.count,
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Icon name="search" />
        <TextInput
          accessibilityLabel="Find in request and response"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setQuery}
          placeholder="Find in request and response"
          placeholderTextColor={theme.colors.muted}
          returnKeyType="search"
          style={styles.input}
          testID="request-details-search"
          value={query}
        />
        {!!query && (
          <Pressable
            accessibilityLabel="Clear search"
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => setQuery('')}
          >
            <Text style={styles.clear}>×</Text>
          </Pressable>
        )}
      </View>

      {!!normalizedQuery && (
        <View style={styles.results}>
          <Text accessibilityLiveRegion="polite" style={styles.summary}>
            {totalMatches === 0
              ? `No matches for “${normalizedQuery}”`
              : `${totalMatches} ${
                  totalMatches === 1 ? 'match' : 'matches'
                } in ${results.length} ${
                  results.length === 1 ? 'section' : 'sections'
                }`}
          </Text>

          {results.map((result) => (
            <View
              key={result.key}
              style={styles.result}
              testID={`request-details-search-result-${result.key}`}
            >
              <View style={styles.resultHeader}>
                <Text style={styles.resultLabel}>{result.label}</Text>
                <Text style={styles.resultCount}>
                  {result.count} {result.count === 1 ? 'match' : 'matches'}
                </Text>
              </View>
              <Text numberOfLines={3} selectable style={styles.snippet}>
                {result.snippet.before}
                <Text style={styles.highlight}>{result.snippet.match}</Text>
                {result.snippet.after}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const themedStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: 10,
      paddingBottom: 5,
    },
    searchBar: {
      alignItems: 'center',
      backgroundColor: theme.colors.card,
      borderColor: theme.colors.muted,
      borderRadius: 10,
      borderWidth: 1,
      flexDirection: 'row',
      minHeight: 44,
      paddingLeft: 10,
      paddingRight: 12,
    },
    input: {
      color: theme.colors.text,
      flex: 1,
      fontSize: 16,
      paddingVertical: 8,
    },
    clear: {
      color: theme.colors.muted,
      fontSize: 28,
      lineHeight: 30,
      marginLeft: 8,
    },
    results: {
      marginTop: 8,
    },
    summary: {
      color: theme.colors.muted,
      fontSize: 13,
      marginBottom: 6,
    },
    result: {
      backgroundColor: theme.colors.card,
      borderRadius: 8,
      marginBottom: 6,
      padding: 10,
    },
    resultHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 5,
    },
    resultLabel: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: 'bold',
    },
    resultCount: {
      color: theme.colors.link,
      fontSize: 12,
      fontWeight: 'bold',
    },
    snippet: {
      color: theme.colors.text,
      fontSize: 12,
      lineHeight: 18,
    },
    highlight: {
      backgroundColor: '#ffe66d',
      color: '#000000',
      fontWeight: 'bold',
    },
  });

export default RequestDetailsSearch;
