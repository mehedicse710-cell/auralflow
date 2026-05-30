import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { usePlayerStore } from '@/utils/playerStore';
import { useRouter } from 'expo-router';
import { TransitionView } from 'react-native-screen-transitions';
import { FEATURED_PLAYLISTS, RECOMMENDED_TRACKS, TOP_CHARTS } from '@/utils/musicData';

const MOCK_CATEGORIES = ['For You', 'Relax', 'Workout', 'Focus', 'Party'];

const RECENTLY_PLAYED = [
  {
    id: '4',
    title: 'Daily Mix 1',
    artwork: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=300&h=300&fit=crop',
    route: '/playlist/daily-mix-1',
  },
  {
    id: '5',
    title: 'Discover Weekly',
    artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    route: '/playlist/chill-vibes',
  },
  {
    id: '6',
    title: 'Liked Songs',
    artwork: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?w=300&h=300&fit=crop',
    route: '/playlist/daily-mix-1',
  },
  {
    id: '7',
    title: 'Release Radar',
    artwork: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop',
    route: '/playlist/chill-vibes',
  },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const setTrack = usePlayerStore((state) => state.setTrack);
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', paddingTop: insets.top }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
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
            Good morning
          </Text>
        </View>

        {/* Categories (Outline Pills) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          style={{ flexGrow: 0, marginBottom: 32 }}
        >
          {MOCK_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={{
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 999,
                paddingHorizontal: 16,
                paddingVertical: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '500',
                  color: '#374151',
                  fontFamily: 'Inter_500Medium',
                }}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recently Played Grid (Ghost Structure) */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {RECENTLY_PLAYED.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => item.route && router.push(item.route)}
                style={{
                  width: '48.5%',
                  height: 56,
                  backgroundColor: '#F9FAFB',
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  flexDirection: 'row',
                  alignItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <Image source={{ uri: item.artwork }} style={{ width: 56, height: 56 }} />
                <Text
                  style={{
                    flex: 1,
                    marginLeft: 12,
                    fontSize: 13,
                    fontWeight: '600',
                    color: '#111827',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Recommended for You (Feature Cards) */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#111827',
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              Recommended for you
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            style={{ flexGrow: 0 }}
          >
            {RECOMMENDED_TRACKS.map((track) => (
              <Pressable key={track.id} onPress={() => setTrack(track)} style={{ width: 160 }}>
                <TransitionView transitionId={`artwork-${track.id}`}>
                  <Image
                    source={{ uri: track.artwork }}
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                    }}
                  />
                </TransitionView>
                <Text
                  style={{
                    marginTop: 12,
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#111827',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                  numberOfLines={1}
                >
                  {track.title}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    fontSize: 13,
                    color: '#6B7280',
                    fontFamily: 'Inter_400Regular',
                  }}
                  numberOfLines={1}
                >
                  {track.artist}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Playlists */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#111827',
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              Featured playlists
            </Text>
            <TouchableOpacity onPress={() => router.push('/playlist/daily-mix-1')}>
              <Text style={{ color: '#2563EB', fontFamily: 'Inter_600SemiBold' }}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            style={{ flexGrow: 0 }}
          >
            {FEATURED_PLAYLISTS.map((playlist) => (
              <Pressable
                key={playlist.id}
                onPress={() => router.push(`/playlist/${playlist.id}`)}
                style={{ width: 160 }}
              >
                <Image
                  source={{ uri: playlist.artwork }}
                  style={{
                    width: 160,
                    height: 160,
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                  }}
                />
                <Text
                  style={{
                    marginTop: 12,
                    fontSize: 15,
                    fontWeight: '700',
                    color: '#111827',
                    fontFamily: 'Inter_700Bold',
                  }}
                  numberOfLines={1}
                >
                  {playlist.title}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    fontSize: 13,
                    color: '#6B7280',
                    fontFamily: 'Inter_400Regular',
                  }}
                  numberOfLines={2}
                >
                  {playlist.description}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Top Charts Section */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#111827',
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              Top charts
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            style={{ flexGrow: 0 }}
          >
            {TOP_CHARTS.map((track) => (
              <Pressable key={track.id} onPress={() => setTrack(track)} style={{ width: 140 }}>
                <Image
                  source={{ uri: track.artwork }}
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                  }}
                />
                <Text
                  style={{
                    marginTop: 12,
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#111827',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                  numberOfLines={1}
                >
                  {track.title}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    fontSize: 13,
                    color: '#6B7280',
                    fontFamily: 'Inter_400Regular',
                  }}
                  numberOfLines={1}
                >
                  {track.artist}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* New Releases Section */}
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#111827',
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              New releases
            </Text>
          </View>
          {RECOMMENDED_TRACKS.slice(0, 2).map((track) => (
            <TouchableOpacity
              key={`new-${track.id}`}
              onPress={() => setTrack(track)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 16,
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                padding: 12,
              }}
            >
              <Image
                source={{ uri: track.artwork }}
                style={{ width: 64, height: 64, borderRadius: 8 }}
              />
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: '600',
                    color: '#111827',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  {track.title}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: '#6B7280',
                    fontFamily: 'Inter_400Regular',
                    marginTop: 2,
                  }}
                >
                  {track.artist}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: '#EFF6FF',
                  borderRadius: 999,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                }}
              >
                <Text
                  style={{
                    color: '#2563EB',
                    fontSize: 12,
                    fontWeight: '600',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  Play
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
