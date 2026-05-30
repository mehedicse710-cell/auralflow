import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search as SearchIcon, X } from 'lucide-react-native';
import { useState } from 'react';
import { Image } from 'expo-image';
import { usePlayerStore } from '@/utils/playerStore';
import { useQuery } from '@tanstack/react-query';
import KeyboardAvoidingAnimatedView from '@/components/KeyboardAvoidingAnimatedView';

const GENRES = [
  { id: '1', name: 'Pop', color: '#E91E63' },
  { id: '2', name: 'Hip-Hop', color: '#FF9800' },
  { id: '3', name: 'Electronic', color: '#2196F3' },
  { id: '4', name: 'Rock', color: '#F44336' },
  { id: '5', name: 'Indie', color: '#4CAF50' },
  { id: '6', name: 'Jazz', color: '#9C27B0' },
  { id: '7', name: 'Classical', color: '#795548' },
  { id: '8', name: 'Mood', color: '#607D8B' },
];

export default function Search() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const setTrack = usePlayerStore((state) => state.setTrack);

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', query],
    queryFn: async () => {
      if (query.length < 2) return [];
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_BASE_URL}/api/music/search?q=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: query.length >= 2,
  });

  return (
    <KeyboardAvoidingAnimatedView
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      behavior="padding"
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {/* Search Bar Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
              trackingTight: -1,
              marginBottom: 20,
            }}
          >
            Search
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F9FAFB',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 12,
              paddingHorizontal: 12,
              height: 48,
            }}
          >
            <SearchIcon size={20} color="#6B7280" />
            <TextInput
              placeholder="What do you want to listen to?"
              placeholderTextColor="#9CA3AF"
              value={query}
              onChangeText={setQuery}
              style={{
                flex: 1,
                marginLeft: 10,
                fontSize: 15,
                color: '#111827',
                fontFamily: 'Inter_400Regular',
              }}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')}>
                <X size={20} color="#6B7280" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {query.length >= 2 ? (
            <>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '600',
                  color: '#111827',
                  fontFamily: 'Inter_600SemiBold',
                  marginBottom: 16,
                }}
              >
                Top results
              </Text>
              {isLoading ? (
                <ActivityIndicator color="#2563EB" />
              ) : (
                results?.map((track: any) => (
                  <TouchableOpacity
                    key={track.id}
                    onPress={() => setTrack(track)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <Image
                      source={{ uri: track.artwork }}
                      style={{ width: 48, height: 48, borderRadius: 4 }}
                    />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: '#111827',
                          fontFamily: 'Inter_600SemiBold',
                        }}
                        numberOfLines={1}
                      >
                        {track.title}
                      </Text>
                      <Text
                        style={{ fontSize: 13, color: '#6B7280', fontFamily: 'Inter_400Regular' }}
                        numberOfLines={1}
                      >
                        {track.artist}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </>
          ) : (
            <>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '600',
                  color: '#111827',
                  fontFamily: 'Inter_600SemiBold',
                  marginBottom: 16,
                }}
              >
                Browse all
              </Text>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                {GENRES.map((genre) => (
                  <TouchableOpacity
                    key={genre.id}
                    style={{
                      width: '48%',
                      aspectRatio: 1.6,
                      backgroundColor: genre.color,
                      borderRadius: 12,
                      padding: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: '700',
                        color: '#FFFFFF',
                        fontFamily: 'Inter_700Bold',
                      }}
                    >
                      {genre.name}
                    </Text>
                    {/* Optional: Add a tilted image in the corner like Spotify */}
                    <View
                      style={{
                        position: 'absolute',
                        bottom: -10,
                        right: -10,
                        width: 70,
                        height: 70,
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        borderRadius: 8,
                        transform: [{ rotate: '25deg' }],
                      }}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </KeyboardAvoidingAnimatedView>
  );
}
