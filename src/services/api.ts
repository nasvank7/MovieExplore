import { API_KEY, BASE_URL } from '../constants/config';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export interface MovieDetails extends Movie {
  Released: string;
  Plot: string;
}

export const fetchMovies = async (query: string, page = 1) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`);
  return res.json();
};

export const fetchMovieDetails = async (id: string): Promise<MovieDetails> => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  return res.json();
};
