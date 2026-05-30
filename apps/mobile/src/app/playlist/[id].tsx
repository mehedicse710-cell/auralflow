import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { usePlayerStore } from '@/utils/playerStore';
import { PLAYLISTS } from '@/utils/musicData';
import { ChevronDown, Play, Heart, Share2, MoreHorizontal } from 'lucide-react-native';

export default function PlaylistScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const playlist = PLAYLISTS.find((item) => item.id === id);
  const setTrack = usePlayerStore((state) => state.setTrack);

  if (!playlist) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>Playlist not found</Text>
        <Text style={{ marginTop: 8, fontSize: 14, color: '#6B7280', textAlign: 'center' }}>
          Try selecting one of your saved playlists from the library.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View
        style={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 24,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 8 }}>
          <ChevronDown size={28} color="#111827" />
        </TouchableOpacity>
        <TouchableOpacity style={{ padding: 8 }}>
          <MoreHorizontal size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: playlist.artwork }}
          style={{ width: '100%', aspectRatio: 1, borderRadius: 24, marginTop: 16, borderWidth: 1, borderColor: '#E5E7EB' }}
        />

        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 12, fontWeight: '600', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'Inter_600SemiBold' }}>
            Playlist
          </Text>
          <Text style={{ fontSize: 34, fontWeight: '800', color: '#111827', marginTop: 8, fontFamily: 'Inter_700Bold' }}>
            {playlist.title}
          </Text>
          <Text style={{ fontSize: 15, color: '#6B7280', marginTop: 8, lineHeight: 22, fontFamily: 'Inter_400Regular' }}>
            {playlist.description}
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <TouchableOpacity
              onPress={() => setTrack(playlist.tracks[0])}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                backgroundColor: '#111827',
                paddingHorizontal: 18,
                paddingVertical: 12,
                borderRadius: 999,
              }}
            >
              <Play size={20} color="#FFFFFF" />
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700', fontFamily: 'Inter_700Bold' }}>
                Play
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: '#EFF6FF',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Heart size={20} color="#2563EB" />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: '#EFF6FF',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Share2 size={20} color="#2563EB" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ marginTop: 32 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 16, fontFamily: 'Inter_700Bold' }}>
            Tracks
          </Text>
          {playlist.tracks.map((track, index) => (
            <Pressable
              key={track.id}
              onPress={() => setTrack(track)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: '#F3F4F6',
              }}
            >
              <Text style={{ width: 28, fontSize: 14, color: '#6B7280', fontFamily: 'Inter_500Medium' }}>
                {index + 1}
              </Text>
              <Image source={{ uri: track.artwork }} style={{ width: 56, height: 56, borderRadius: 10, marginRight: 14 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', fontFamily: 'Inter_700Bold' }} numberOfLines={1}>
                  {track.title}
                </Text>
                <Text style={{ fontSize: 14, color: '#6B7280', marginTop: 4, fontFamily: 'Inter_400Regular' }} numberOfLines={1}>
                  {track.artist}
                </Text>
              </View>
              <Play size={22} color="#2563EB" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
