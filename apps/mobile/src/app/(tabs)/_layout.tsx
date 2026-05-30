import { Tabs } from 'expo-router';
import { Home, Search, Library, Compass, Play, Pause } from 'lucide-react-native';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import { usePlayerStore } from '@/utils/playerStore';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

function MiniPlayer() {
  const { currentTrack, isPlaying, togglePlay } = usePlayerStore();
  const router = useRouter();

  if (!currentTrack) return null;

  return (
    <Pressable
      onPress={() => router.push(`/player/${currentTrack.id}`)}
      style={{
        position: 'absolute',
        bottom: 0,
        left: 8,
        right: 8,
        height: 64,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        marginBottom: 8,
        // Using shadow for floating element per design system exceptions
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Image
        source={{ uri: currentTrack.artwork }}
        style={{ width: 44, height: 44, borderRadius: 6 }}
      />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#111827',
            fontFamily: 'Inter_600SemiBold',
          }}
          numberOfLines={1}
        >
          {currentTrack.title}
        </Text>
        <Text
          style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter_400Regular' }}
          numberOfLines={1}
        >
          {currentTrack.artist}
        </Text>
      </View>
      <TouchableOpacity
        onPress={(e) => {
          e.stopPropagation();
          togglePlay();
        }}
        style={{ padding: 8 }}
      >
        {isPlaying ? (
          <Pause size={24} color="#111827" fill="#111827" />
        ) : (
          <Play size={24} color="#111827" fill="#111827" />
        )}
      </TouchableOpacity>
    </Pressable>
  );
}

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderColor: '#E5E7EB',
            // remove height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#2563EB',
          tabBarInactiveTintColor: '#6B7280',
          tabBarLabelStyle: {
            fontFamily: 'Inter_500Medium',
            fontSize: 11,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Home size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => <Search size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="browse"
          options={{
            title: 'Browse',
            tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            title: 'Library',
            tabBarIcon: ({ color }) => <Library size={24} color={color} />,
          }}
        />
      </Tabs>
      <MiniPlayer />
    </View>
  );
}
