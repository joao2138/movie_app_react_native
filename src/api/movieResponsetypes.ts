export interface Movie {
  movieId: string;
  movieName: string;
  description: string;
  genres: string;
  coverUrl: string;
  releasedAt: string;
  favorited: boolean;
}

export interface MovieResponse {
  itemsReturned: number;
  skip: number;
  limit: number;
  hasMore: boolean;
  data: Movie[];
}