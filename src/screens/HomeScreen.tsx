import React, { useEffect, useState } from 'react';
import {
  TextInput,
  ActivityIndicator,
  Text,
  FlatList,
  RefreshControl,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import globalStyles from '../styles/globalStyles';
import MovieCard from '../components/MovieCard';
import { fetchMovies, Movie } from '../services/api';
import colors from '../styles/colors';
import { RootStackParamList } from '../../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const randomKeywords = [
  'Batman',
  'Avengers',
  'Harry Potter',
  'Spider-Man',
  'Star Wars',
  'Matrix',
  'Inception',
  'Jurassic',
  'Mission Impossible',
  'Pirates',
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [randomQuery, setRandomQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadRandomMovies();
  }, []);


  const loadRandomMovies = () => {
    const keyword = randomKeywords[Math.floor(Math.random() * randomKeywords.length)];
    setRandomQuery(keyword);
    setQuery('');
    setPage(1);
    loadMovies(keyword, 1);
  };

  const loadMovies = async (search: string, pageNum: number, append = false) => {
    if (!search.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchMovies(search, pageNum);
      if (data.Response === 'True' && data.Search) {
        setMovies((prev) => (append ? [...prev, ...data.Search] : data.Search));
        setHasMore(data.Search.length > 0);
      } else {
        setMovies([]);
        setHasMore(false);
        setError(data.Error || 'No movies found');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  
  const handleSearch = (text: string) => {
    setQuery(text);
    if (text.trim().length === 0) {
      loadRandomMovies();
    } else if (text.trim().length > 2) {
      setPage(1);
      loadMovies(text, 1);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadMovies(query || randomQuery, nextPage, true);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadRandomMovies();
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <TextInput
        placeholder="Search movies..."
        value={query}
        onChangeText={handleSearch}
        style={globalStyles.searchBox}
        placeholderTextColor={'#CCCCC'}
      />

      {loading && movies.length === 0 ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20 }} />
      ) : error ? (
        <Text style={globalStyles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.imdbID}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('Details', { imdbID: item.imdbID })}
            />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
          }
          ListFooterComponent={
            loading && movies.length > 0 ? (
              <ActivityIndicator size="small" color={colors.primary} style={{ marginVertical: 10 }} />
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
