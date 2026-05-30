import { View, Text, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Heart,
  Share2,
  MoreHorizontal,
} from 'lucide-react-native';
import { Image } from 'expo-image';
import { usePlayerStore } from '@/utils/playerStore';
import Slider from '@react-native-community/slider';
import { TransitionView } from 'react-native-screen-transitions';
import { useEffect, useState, useRef } from 'react';
import { Svg, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');
const ARTWORK_SIZE = width - 48;

export default function PlayerScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentTrack, isPlaying, togglePlay, position, duration, seek } = usePlayerStore();

  const [showUI, setShowUI] = useState(false);
  const uiOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowUI(true);
      Animated.timing(uiOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, 400);
    return () => clearTimeout(timer);
  }, [uiOpacity]);

  if (!currentTrack) return null;

  const formatTime = (millis: number) => {
    const minutes = Math.floor(millis / 60000);
    const seconds = ((millis % 60000) / 1000).toFixed(0);
    return `${minutes}:${Number(seconds) < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {/* Background/Overlay - SaaS style: clean white with subtle details */}

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
          <ChevronDown size={28} color="#111827" />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '600',
              color: '#6B7280',
              textTransform: 'uppercase',
              letterSpacing: 1,
              fontFamily: 'Inter_600SemiBold',
            }}
          >
            Playing from your library
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '700',
              color: '#111827',
              fontFamily: 'Inter_700Bold',
            }}
          >
            Daily Mix 1
          </Text>
        </View>
        <TouchableOpacity style={{ padding: 4 }}>
          <MoreHorizontal size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 }}
      >
        {/* Artwork */}
        <TransitionView transitionId={`artwork-${currentTrack.id}`}>
          <Image
            source={{ uri: currentTrack.artwork }}
            style={{
              width: ARTWORK_SIZE,
              height: ARTWORK_SIZE,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          />
        </TransitionView>

        {/* Track Info & Actions (Fades in after transition) */}
        {showUI && (
          <Animated.View style={{ width: '100%', marginTop: 40, opacity: uiOpacity }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View style={{ flex: 1, marginRight: 16 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: '700',
                    color: '#111827',
                    fontFamily: 'Inter_700Bold',
                  }}
                  numberOfLines={1}
                >
                  {currentTrack.title}
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    color: '#6B7280',
                    fontFamily: 'Inter_400Regular',
                    marginTop: 4,
                  }}
                  numberOfLines={1}
                >
                  {currentTrack.artist}
                </Text>
              </View>
              <TouchableOpacity>
                <Heart size={28} color="#2563EB" fill="#2563EB" />
              </TouchableOpacity>
            </View>

            {/* Progress Bar */}
            <View style={{ marginTop: 32 }}>
              <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={0}
                maximumValue={duration}
                value={position}
                minimumTrackTintColor="#2563EB"
                maximumTrackTintColor="#E5E7EB"
                thumbTintColor="#2563EB"
                onSlidingComplete={seek}
              />
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: -4 }}
              >
                <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter_400Regular' }}>
                  {formatTime(position)}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter_400Regular' }}>
                  {formatTime(duration)}
                </Text>
              </View>
            </View>

            {/* Controls */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 32,
              }}
            >
              <TouchableOpacity>
                <Shuffle size={24} color="#6B7280" />
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 32 }}>
                <TouchableOpacity>
                  <SkipBack size={36} color="#111827" fill="#111827" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={togglePlay}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 36,
                    backgroundColor: '#111827',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {isPlaying ? (
                    <Pause size={32} color="#FFFFFF" fill="#FFFFFF" />
                  ) : (
                    <Play size={32} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 4 }} />
                  )}
                </TouchableOpacity>
                <TouchableOpacity>
                  <SkipForward size={36} color="#111827" fill="#111827" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Repeat size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            {/* Secondary Actions */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 48,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Share2 size={20} color="#6B7280" />
                  <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter_500Medium' }}>
                    Share
                  </Text>
                </TouchableOpacity>

                {/* Circular Data Ring (SaaS Style) */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Svg width="24" height="24" viewBox="0 0 24 24">
                      <Circle cx="12" cy="12" r="10" stroke="#F3F4F6" strokeWidth="2" fill="none" />
                      <Circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="#EA580C"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="62.8"
                        strokeDashoffset="18"
                        strokeLinecap="round"
                      />
                    </Svg>
                    <View style={{ position: 'absolute' }}>
                      <Text style={{ fontSize: 7, fontWeight: '700', color: '#111827' }}>HQ</Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter_500Medium' }}>
                    High Fidelity
                  </Text>
                </View>
              </View>

              {/* Soft Action Pill */}
              <TouchableOpacity
                style={{
                  backgroundColor: '#EFF6FF',
                  borderRadius: 999,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <View
                  style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#2563EB' }}
                />
                <Text
                  style={{
                    color: '#2563EB',
                    fontSize: 13,
                    fontWeight: '600',
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  Lyrics
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}
      </View>

      {/* Footer Inset Spacer */}
      <View style={{ height: insets.bottom + 20 }} />
    </View>
  );
}
