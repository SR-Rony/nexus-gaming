import type {
  Game,
  GameImage,
  GameVideo,
  GameFeature,
  GameRequirement,
  Genre,
  Platform,
  NewsArticle,
  NewsCategory,
  Video,
  VideoCategory,
} from '@prisma/client';

export type GameWithRelations = Game & {
  genres: { genre: Genre }[];
  platforms: { platform: Platform }[];
  images: GameImage[];
  videos: GameVideo[];
  features: GameFeature[];
  requirements: GameRequirement[];
};

export type GameCardData = Pick<
  Game,
  'id' | 'title' | 'slug' | 'coverImage' | 'rating' | 'status'
> & {
  genres: { genre: Pick<Genre, 'name' | 'slug'> }[];
  platforms: { platform: Pick<Platform, 'name' | 'slug'> }[];
};

export type NewsArticleWithRelations = NewsArticle & {
  category: NewsCategory | null;
};

export type VideoWithCategory = Video & {
  category: VideoCategory | null;
};
