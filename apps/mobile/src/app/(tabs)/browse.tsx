import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { usePlayerStore } from '@/utils/playerStore';
import { FEATURED_PLAYLISTS, RECOMMENDED_TRACKS } from '@/utils/musicData';

export default function Browse() {
  const insets = useSafeAreaInsets();
  const setTrack = usePlayerStore((state) => state.setTrack);

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', paddingTop: insets.top }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
              trackingTight: -1,
            }}
          >
            Browse
          </Text>
          <Text
            style={{
              marginTop: 8,
              fontSize: 15,
              color: '#6B7280',
              fontFamily: 'Inter_400Regular',
            }}
          >
            Discover curated playlists, trending hits, and fresh audio picks.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
              marginBottom: 16,
            }}
          >
            Featured Collections
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16 }}
          >
            {FEATURED_PLAYLISTS.map((playlist) => (
              <TouchableOpacity
                key={playlist.id}
                style={{
                  width: 220,
                  borderRadius: 20,
                  overflow: 'hidden',
                  backgroundColor: '#111827',
                }}
              >
                <Image
                  source={{ uri: playlist.artwork }}
                  style={{ width: 220, height: 220 }}
                />
                <View style={{ padding: 16 }}>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: '700',
                      color: '#FFFFFF',
                      fontFamily: 'Inter_700Bold',
                    }}
                    numberOfLines={1}
                  >
                    {playlist.title}
                  </Text>
                  <Text
                    style={{
                      marginTop: 6,
                      fontSize: 13,
                      color: '#D1D5DB',
                      fontFamily: 'Inter_400Regular',
                    }}
                    numberOfLines={2}
                  >
                    {playlist.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
              marginBottom: 16,
            }}
          >
            Trending now
          </Text>
          <View style={{ gap: 16 }}>
            {RECOMMENDED_TRACKS.map((track) => (
              <TouchableOpacity
                key={track.id}
                onPress={() => setTrack(track)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#F8FAFC',
                  borderRadius: 16,
                  padding: 16,
                }}
              >
                <Image
                  source={{ uri: track.artwork }}
                  style={{ width: 64, height: 64, borderRadius: 14 }}
                />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '700',
                      color: '#111827',
                      fontFamily: 'Inter_700Bold',
                    }}
                    numberOfLines={1}
                  >
                    {track.title}
                  </Text>
                  <Text
                    style={{
                      marginTop: 4,
                      fontSize: 14,
                      color: '#6B7280',
                      fontFamily: 'Inter_400Regular',
                    }}
                    numberOfLines={1}
                  >
                    {track.artist}
                  </Text>
                </View>
                <Text
                  style={{
                    color: '#2563EB',
                    fontSize: 13,
                    fontWeight: '700',
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  Play
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
