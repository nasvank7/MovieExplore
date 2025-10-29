import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchMovieDetails, MovieDetails } from '../services/api';
import colors from '../styles/colors';
import { RootStackParamList } from '../../types';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;
type NavigationProp = StackNavigationProp<RootStackParamList, 'Details'>;

interface Props {
  route: DetailsScreenRouteProp;
}

const DetailsScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<NavigationProp>();
  const { imdbID } = route.params;
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDetails();
  }, []);

  const loadDetails = async () => {
    setLoading(true);
    try {
      const data = await fetchMovieDetails(imdbID);
      setMovie(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !movie) {
    return (
      <ActivityIndicator
        size="large"
        color={colors.primary}
        style={{ marginTop: 50 }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
    
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
         <Text>{'<'}</Text>
        </TouchableOpacity> */}
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.headerTitle}
        >
          {movie.Title}
        </Text>

        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={{
            uri:
              movie.Poster !== 'N/A'
                ? movie.Poster
                : '',
          }}
          style={styles.poster}
        />
        <Text style={styles.title}>{movie.Title}</Text>
        <Text style={styles.subtitle}>Released: {movie.Released}</Text>
        <Text style={styles.plot}>{movie.Plot}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#CCCCCC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  backButton: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  poster: {
    width: 300,
    height: 450,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.gray,
    marginVertical: 10,
  },
  plot: {
    textAlign: 'justify',
    lineHeight: 22,
  },
});
