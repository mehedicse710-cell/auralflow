import { create } from 'zustand';
import { Audio } from 'expo-av';

interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  url: string;
  duration?: number;
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  sound: Audio.Sound | null;
  position: number;
  duration: number;
  setTrack: (track: Track) => Promise<void>;
  togglePlay: () => Promise<void>;
  seek: (millis: number) => Promise<void>;
  updateStatus: (position: number, duration: number) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  sound: null,
  position: 0,
  duration: 0,

  setTrack: async (track: Track) => {
    const { sound: existingSound } = get();
    if (existingSound) {
      await existingSound.unloadAsync();
    }

    let streamUrl = track.url;

    // If the URL is just our internal API path, fetch the real stream URL
    if (streamUrl.startsWith('/api/music/stream')) {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_BASE_URL}${streamUrl}`);
        const data = await response.json();
        if (data.url) {
          streamUrl = data.url;
        }
      } catch (error) {
        console.error('Failed to fetch stream URL', error);
      }
    }

    const { sound } = await Audio.Sound.createAsync(
      { uri: streamUrl },
      { shouldPlay: true },
      (status) => {
        if (status.isLoaded) {
          set({
            position: status.positionMillis,
            duration: status.durationMillis || 0,
            isPlaying: status.isPlaying,
          });
        }
      }
    );

    set({ currentTrack: track, sound, isPlaying: true });
  },

  togglePlay: async () => {
    const { sound, isPlaying } = get();
    if (!sound) return;

    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
    set({ isPlaying: !isPlaying });
  },

  seek: async (millis: number) => {
    const { sound } = get();
    if (sound) {
      await sound.setPositionAsync(millis);
    }
  },

  updateStatus: (position, duration) => {
    set({ position, duration });
  },
}));
