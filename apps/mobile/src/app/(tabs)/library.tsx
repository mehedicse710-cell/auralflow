import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Plus, ListFilter, Grid2X2 } from 'lucide-react-native';
import { Image } from 'expo-image';
import { LIBRARY_ITEMS } from '@/utils/musicData';


export default function Library() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', paddingTop: insets.top }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 20,
          marginBottom: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#2563EB',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14 }}>A</Text>
          </View>
          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
            }}
          >
            Your Library
          </Text>
        </View>
        <TouchableOpacity>
          <Plus size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      {/* Filters (Pills) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        style={{ flexGrow: 0, marginBottom: 16 }}
      >
        {['Playlists', 'Artists', 'Albums', 'Podcasts'].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 999,
              paddingHorizontal: 16,
              paddingVertical: 6,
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
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List Controls */}
      <View
        style={{
          paddingHorizontal: 20,
          marginBottom: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <ListFilter size={18} color="#6B7280" />
          <Text
            style={{
              fontSize: 13,
              color: '#111827',
              fontWeight: '500',
              fontFamily: 'Inter_500Medium',
            }}
          >
            Recent
          </Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Grid2X2 size={18} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {LIBRARY_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => item.route && router.push(item.route)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 20,
              paddingVertical: 8,
            }}
          >
            <Image
              source={{ uri: item.artwork }}
              style={{ width: 64, height: 64, borderRadius: item.type === 'Artist' ? 32 : 4 }}
            />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#111827',
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: '#6B7280',
                  fontFamily: 'Inter_400Regular',
                  marginTop: 2,
                }}
              >
                {item.pinned ? '📌 ' : ''}
                {item.type} • {item.artist || `${item.count} songs`}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
