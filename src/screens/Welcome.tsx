import { MotionPressable as Pressable } from '../components/motion';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Gradient as LinearGradient } from '../components/ui';
import { useLayout } from '../hooks/useLayout';
import { Reveal, WinterAtmosphere, useMotion } from '../components/motion';
import { WebView } from 'react-native-webview';
import { images } from '../data/images';
import { Button, colors, Icon, s } from '../components/ui';
import { perform, useApp } from '../state/AppContext';
const html = `<html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:transparent;display:flex;align-items:center;justify-content:center;height:100vh}.bar{width:160px;height:4px;background:#ffffff22;border-radius:10px;overflow:hidden}.fill{height:100%;background:linear-gradient(90deg,#ae59ff,white);animation:load 4s linear forwards}@keyframes load{from{width:0}to{width:100%}}</style><div class="bar"><div class="fill"></div></div><script>setTimeout(()=>window.ReactNativeWebView.postMessage('complete'),4000)</script></html>`;
export function Splash({ onFinish }: { onFinish: () => void }) {
  const { width, height, insets } = useLayout();
  const motion = useMotion();
  const logoSize = Math.min(width - 40, height * 0.415, 420);
  const titleGap = Math.min(60, height * 0.07);
  const logoTop = Math.max(
    insets.top + 16,
    Math.min(
      height * 0.272,
      height - insets.bottom - logoSize - titleGap - 112,
    ),
  );
  useEffect(() => {
    const timeout = setTimeout(onFinish, 4000);
    return () => clearTimeout(timeout);
  }, [onFinish]);
  return (
    <ImageBackground
      source={images['royal-ice-splash-background.png']}
      style={s.screen}
      resizeMode="cover"
      blurRadius={2}
    >
      <StatusBar hidden />
      <LinearGradient
        colors={['#09061966', '#18092b33', '#0c061d88']}
        style={{
          flex: 1,
          paddingTop: logoTop,
          paddingLeft: 20 + insets.left,
          paddingRight: 20 + insets.right,
        }}
      >
        <Image
          source={images['royal-ice-emblem.png']}
          resizeMode="contain"
          style={{
            width: logoSize,
            height: logoSize,
            flexShrink: 0,
            borderRadius: logoSize * 0.08,
            alignSelf: 'center',
          }}
        />
        <Text
          maxFontSizeMultiplier={1.2}
          style={{
            color: '#fff',
            fontSize: 30,
            lineHeight: 38,
            fontWeight: '500',
            textAlign: 'center',
            marginTop: titleGap,
          }}
        >
          Joa Casino Ice
        </Text>
      </LinearGradient>
      <View
        style={{
          position: 'absolute',
          bottom: Math.max(insets.bottom, 18),
          width: '100%',
          height: 40,
        }}
      >
        <WebView
          source={{
            html: motion
              ? html
              : html.replace('animation:load 4s linear forwards', 'width:100%'),
          }}
          originWhitelist={['*']}
          scrollEnabled={false}
          onMessage={e => {
            if (e.nativeEvent.data === 'complete') {
              onFinish();
            }
          }}
          style={{ backgroundColor: 'transparent' }}
        />
      </View>
    </ImageBackground>
  );
}
const slides = [
  {
    image: 'royal-ice-palace-entrance.png',
    icon: 'crown',
    eyebrow: 'A world of winter wonder',
    title: 'Welcome to Royal Ice Palace',
    body: 'Enter a spectacular winter entertainment destination filled with elegant ice skating arenas, illuminated attractions, and unforgettable royal experiences.',
  },
  {
    image: 'royal-ice-palace-interior.png',
    icon: 'ticket',
    eyebrow: 'Your next great glide',
    title: 'Book Your Ice Experience',
    body: 'Explore our skating arenas, choose your preferred session, select the number of guests, and save a convenient QR ticket. No personal information required.',
  },
  {
    image: 'royal-ice-winter-park.png',
    icon: 'Activities',
    eyebrow: 'So much more to explore',
    title: 'Discover the Entire Palace',
    body: 'Order delicious food, explore winter attractions, discover skating lessons, and navigate the palace using an interactive map.',
  },
];
export function Onboarding() {
  const [index, setIndex] = useState(0);
  const { update } = useApp();
  const { height, width, wide, short, insets } = useLayout();
  const compact = height < 740;
  const slide = slides[index];
  const finish = () =>
    perform(() => update(data => ({ ...data, onboarded: true })));
  return (
    <SafeAreaView style={s.screen} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          flexDirection: wide ? 'row' : 'column',
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <ImageBackground
          source={images[slide.image]}
          style={{
            width: wide ? '45%' : '100%',
            height: wide
              ? Math.max(height - insets.bottom, 480)
              : short
              ? 180
              : compact
              ? 210
              : Math.max(250, height * 0.43),
          }}
        >
          <LinearGradient
            colors={['transparent', '#0d081b00', colors.bg]}
            style={{ flex: 1, padding: 24, justifyContent: 'space-between' }}
          >
            <View
              style={[
                s.row,
                {
                  marginTop: 30,
                  alignSelf: 'flex-start',
                  backgroundColor: '#160e28bb',
                  padding: 12,
                  borderRadius: 30,
                  borderWidth: 1,
                  borderColor: '#716083',
                },
              ]}
            >
              <Icon name="crown" size={18} />
              <Text style={[s.label, { color: 'white', letterSpacing: 1 }]}>
                Royal Ice Palace
              </Text>
            </View>
            <View
              style={{
                backgroundColor: '#302044',
                padding: 16,
                borderRadius: 18,
                alignSelf: 'flex-start',
              }}
            >
              <Icon name={slide.icon} size={28} />
            </View>
          </LinearGradient>
        </ImageBackground>
        <Reveal
          key={index}
          style={{
            width: wide ? '55%' : width,
            justifyContent: wide ? 'center' : undefined,
            padding: compact ? 20 : 28,
            gap: compact ? 12 : 22,
            flex: 1,
          }}
        >
          <View style={s.between}>
            <Text style={[s.label, { flex: 1 }]}>{slide.eyebrow}</Text>
            <Text style={s.small}>0{index + 1} / 03</Text>
          </View>
          <Text style={[s.title, compact && { fontSize: 28, lineHeight: 34 }]}>
            {slide.title}
          </Text>
          <Text style={[s.body, compact && { fontSize: 13, lineHeight: 22 }]}>
            {slide.body}
          </Text>
          <Text style={[s.body, compact && { fontSize: 13, lineHeight: 22 }]}>
            Organized by Casino Joa
          </Text>
          <View style={s.row}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={{
                  width: index === i ? 32 : 8,
                  height: 6,
                  backgroundColor: index === i ? colors.accent : '#635273',
                  borderRadius: 4,
                }}
              />
            ))}
          </View>
          <Button
            title={index === 2 ? 'Get Started   →' : 'Next   →'}
            onPress={() => (index === 2 ? finish() : setIndex(index + 1))}
          />
          <View style={s.between}>
            <Pressable
              onPress={() => setIndex(Math.max(0, index - 1))}
              style={{ paddingVertical: 12 }}
            >
              <Text
                style={[s.body, compact && { fontSize: 13, lineHeight: 22 }]}
              >
                {index > 0 ? '‹  Back' : ''}
              </Text>
            </Pressable>
            <Pressable onPress={finish} style={{ paddingVertical: 12 }}>
              <Text
                style={[s.body, compact && { fontSize: 13, lineHeight: 22 }]}
              >
                Skip introduction
              </Text>
            </Pressable>
          </View>
        </Reveal>
      </ScrollView>
      <WinterAtmosphere />
    </SafeAreaView>
  );
}
