export interface TrackData {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  url: string;
  duration?: number;
}

export interface PlaylistData {
  id: string;
  title: string;
  description: string;
  artwork: string;
  trackCount: number;
  tracks: TrackData[];
}

export const RECOMMENDED_TRACKS: TrackData[] = [
  {
    id: '3JZ4pnNtyxQ',
    title: 'One More Night',
    artist: 'Maroon 5',
    artwork: 'https://i.ytimg.com/vi/3JZ4pnNtyxQ/maxresdefault.jpg',
    url: '/api/music/stream?id=3JZ4pnNtyxQ',
  },
  {
    id: '2vjPBrBU-TM',
    title: 'Chandelier',
    artist: 'Sia',
    artwork: 'https://i.ytimg.com/vi/2vjPBrBU-TM/maxresdefault.jpg',
    url: '/api/music/stream?id=2vjPBrBU-TM',
  },
  {
    id: 'VbfpW0pbvaU',
    title: 'Dynamite',
    artist: 'BTS',
    artwork: 'https://i.ytimg.com/vi/VbfpW0pbvaU/maxresdefault.jpg',
    url: '/api/music/stream?id=VbfpW0pbvaU',
  },
];

export const FEATURED_PLAYLISTS: PlaylistData[] = [
  {
    id: 'daily-mix-1',
    title: 'Daily Mix 1',
    description: 'Pop, indie and chill tracks selected for your morning vibe.',
    artwork: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=400&h=400&fit=crop',
    trackCount: 25,
    tracks: [
      {
        id: 'QH2-TGUlwu4',
        title: 'Nyan Cat',
        artist: 'Internet Meme',
        artwork: 'https://i.ytimg.com/vi/QH2-TGUlwu4/maxresdefault.jpg',
        url: '/api/music/stream?id=QH2-TGUlwu4',
        duration: 183000,
      },
      {
        id: 'kXYiU_JCYtU',
        title: 'Numb',
        artist: 'Linkin Park',
        artwork: 'https://i.ytimg.com/vi/kXYiU_JCYtU/maxresdefault.jpg',
        url: '/api/music/stream?id=kXYiU_JCYtU',
        duration: 185000,
      },
      {
        id: 'fJ9rUzIMcZQ',
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        artwork: 'https://i.ytimg.com/vi/fJ9rUzIMcZQ/maxresdefault.jpg',
        url: '/api/music/stream?id=fJ9rUzIMcZQ',
        duration: 354000,
      },
    ],
  },
  {
    id: 'chill-vibes',
    title: 'Chill Vibes',
    description: 'Laid-back electronic and acoustic tracks to unwind.',
    artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
    trackCount: 18,
    tracks: [
      {
        id: 'hLQl3WQQoQ0',
        title: 'Someone Like You',
        artist: 'Adele',
        artwork: 'https://i.ytimg.com/vi/hLQl3WQQoQ0/maxresdefault.jpg',
        url: '/api/music/stream?id=hLQl3WQQoQ0',
        duration: 285000,
      },
      {
        id: 'YQHsXMglC9A',
        title: 'Hello',
        artist: 'Adele',
        artwork: 'https://i.ytimg.com/vi/YQHsXMglC9A/maxresdefault.jpg',
        url: '/api/music/stream?id=YQHsXMglC9A',
        duration: 295000,
      },
    ],
  },
];

export const TOP_CHARTS: TrackData[] = [
  {
    id: 'y6Sxv-sUYtM',
    title: 'Happy',
    artist: 'Pharrell Williams',
    artwork: 'https://i.ytimg.com/vi/y6Sxv-sUYtM/maxresdefault.jpg',
    url: '/api/music/stream?id=y6Sxv-sUYtM',
  },
  {
    id: 'hT_nvWreIhg',
    title: 'Uptown Funk',
    artist: 'Mark Ronson ft. Bruno Mars',
    artwork: 'https://i.ytimg.com/vi/hT_nvWreIhg/maxresdefault.jpg',
    url: '/api/music/stream?id=hT_nvWreIhg',
  },
  {
    id: 'YykjpeuMNEk',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    artwork: 'https://i.ytimg.com/vi/JGwWNGJdvx8/maxresdefault.jpg',
    url: '/api/music/stream?id=JGwWNGJdvx8',
  },
];

export const LIBRARY_ITEMS = [
  {
    id: 'liked-songs',
    title: 'Liked Songs',
    type: 'Playlist',
    count: 42,
    artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop',
    route: '/playlist/daily-mix-1',
    pinned: true,
  },
  {
    id: 'daily-mix-1',
    title: 'Daily Mix 1',
    type: 'Playlist',
    artwork: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=200&h=200&fit=crop',
    route: '/playlist/daily-mix-1',
  },
  {
    id: 'chill-vibes',
    title: 'Chill Vibes',
    type: 'Playlist',
    artwork: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=200&h=200&fit=crop',
    route: '/playlist/chill-vibes',
  },
  {
    id: 'release-radar',
    title: 'Release Radar',
    type: 'Playlist',
    artwork: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?w=200&h=200&fit=crop',
    route: '/playlist/chill-vibes',
  },
];

export const PLAYLISTS: PlaylistData[] = [...FEATURED_PLAYLISTS];
