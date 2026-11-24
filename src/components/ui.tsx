import { MotionPressable as Pressable } from './motion';
import React from 'react';
import {
  Image,
  ImageSourcePropType,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useIsFocused } from '@react-navigation/native';
import { useLayout } from '../hooks/useLayout';
import { Reveal, WinterAtmosphere } from './motion';
import { images } from '../data/images';

export function Gradient({
  children,
  style,
  ...props
}: React.ComponentProps<typeof LinearGradient>) {
  return (
    <View style={[style, { overflow: 'hidden' }]}>
      <LinearGradient
        {...props}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

export const colors = {
  bg: '#0d081b',
  card: '#1b122e',
  panel: '#281a3e',
  text: '#fbf9ff',
  muted: '#bdb3ce',
  accent: '#cbb7ff',
  border: '#382a4c',
};
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    padding: 20,
    paddingBottom: 32,
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    gap: 22,
  },
  title: {
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -1,
  },
  h2: { fontSize: 23, lineHeight: 30, fontWeight: '600', color: colors.text },
  h3: { fontSize: 17, lineHeight: 24, fontWeight: '500', color: colors.text },
  body: { fontSize: 14, lineHeight: 24, color: colors.muted },
  label: {
    fontSize: 11,
    letterSpacing: 2.3,
    lineHeight: 18,
    color: colors.accent,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    overflow: 'hidden',
  },
  panel: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 18,
    gap: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    flexWrap: 'wrap',
  },
  flex: { flex: 1 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 8 },
  input: {
    backgroundColor: '#1c1529',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    minHeight: 49,
    color: colors.text,
    fontSize: 14,
  },
  small: { fontSize: 12, lineHeight: 18, color: colors.muted },
});
const paths: Record<string, string> = {
  crown: 'M3 7l4 4 5-7 5 7 4-4-2 13H5L3 7z M6 17h12',
  Skating: 'M8 3h6v7l5 4v4H6v-5h3V3 M4 21h16 M8 18v3m9-3v3 M9 6h5',
  Cafe: 'M4 8h13v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8z M17 9h2a3 3 0 0 1 0 6h-2 M7 2v3m4-3v3m4-3v3',
  Activities:
    'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4',
  Academy: 'M2 8l10-5 10 5-10 5L2 8z M6 10v7l6 3 6-3v-7M22 8v9',
  Map: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2V5z M9 3v16m6-14v16',
  ticket: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6z M14 7v10',
  bag: 'M5 7h14l2 14H3L5 7z M8 7V5a4 4 0 0 1 8 0v2',
  settings:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1 1-3z',
  saved: 'M6 3h12v18l-6-4-6 4V3z',
  back: 'M15 5l-7 7 7 7',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  check: 'M4 12l5 5L20 6',
  close: 'M6 6l12 12M6 18L18 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
};
export function Icon({
  name,
  size = 23,
  color = colors.accent,
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d={paths[name] || paths.Activities}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: disabled ? 0.4 : pressed ? 0.75 : 1,
      })}
    >
      <Gradient
        colors={secondary ? ['#231b30', '#231b30'] : ['#9a63ed', '#713bd0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          minHeight: 49,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
          borderWidth: secondary ? 1 : 0,
          borderColor: colors.border,
        }}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: 15,
            fontWeight: secondary ? '400' : '600',
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
      </Gradient>
    </Pressable>
  );
}
export function IconButton({
  name,
  onPress,
  label,
  disabled,
}: {
  name: string;
  onPress: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={{
        minWidth: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#21182d',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: colors.border,
        opacity: disabled ? 0.35 : 1,
      }}
    >
      <Icon name={name} size={20} />
    </Pressable>
  );
}
export function DetailImage({
  source,
  aspectRatio = 1.4,
}: {
  source: ImageSourcePropType;
  aspectRatio?: number;
}) {
  return (
    <View
      style={{
        width: '100%',
        aspectRatio,
        maxHeight: 420,
        borderRadius: 23,
        overflow: 'hidden',
      }}
    >
      <Image
        source={source}
        resizeMode="cover"
        style={{ width: '100%', height: '100%', position: 'absolute' }}
      />
    </View>
  );
}
export function Page({
  children,
  scrollRef,
}: {
  children: React.ReactNode;
  scrollRef?: React.Ref<ScrollView>;
}) {
  const layout = useLayout();
  const focused = useIsFocused();
  return (
    <View style={s.screen}>
      <ScrollView
        ref={scrollRef}
        style={s.screen}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <Reveal
          active={focused}
          style={[
            s.content,
            {
              maxWidth: layout.maxWidth,
              padding: layout.gutter,
              paddingLeft: layout.gutter + layout.insets.left,
              paddingRight: layout.gutter + layout.insets.right,
              gap: layout.compact ? 16 : 22,
            },
          ]}
        >
          {children}
          <View
            style={{
              borderTopWidth: 1,
              borderColor: colors.border,
              marginTop: 10,
              paddingTop: 28,
            }}
          >
            <Text style={s.small}>
              ROYAL ICE · A little winter magic. By Casino Joa ↗
            </Text>
          </View>
        </Reveal>
      </ScrollView>
      <WinterAtmosphere active={focused} />
    </View>
  );
}
export function ResponsiveGrid({ children }: { children: React.ReactNode }) {
  const { columns: availableColumns } = useLayout();
  const [width, setWidth] = React.useState(0);
  const columns = width >= 520 ? availableColumns : 1;
  return (
    <View
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}
    >
      {React.Children.toArray(children).map((child, index) => (
        <View
          key={React.isValidElement(child) ? child.key ?? index : index}
          style={{
            width: columns === 2 ? (width - 18) / 2 : '100%',
            minWidth: 0,
          }}
        >
          {child}
        </View>
      ))}
    </View>
  );
}
export function Back({
  onPress,
  label,
}: {
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[s.row, { minHeight: 48 }]}
    >
      <Icon name="back" size={18} />
      <Text style={s.body}>Back to {label}</Text>
    </Pressable>
  );
}
export function Hero({
  image,
  badge,
  title,
  description,
  onPress,
}: {
  image: string;
  badge: string;
  title: string;
  description: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <ImageBackground
        source={images[image]}
        style={{ height: 266, borderRadius: 23, overflow: 'hidden' }}
      >
        <Gradient
          colors={['#0d081b05', '#0d081b00', '#0d081bf5']}
          style={{ flex: 1, padding: 20, justifyContent: 'space-between' }}
        >
          <Text
            style={{
              color: 'white',
              backgroundColor: '#231630bb',
              borderRadius: 20,
              padding: 9,
              alignSelf: 'flex-start',
              fontSize: 10,
            }}
          >
            {badge.toUpperCase()}
          </Text>
          <View style={s.row}>
            <View style={s.flex}>
              <Text style={s.h2}>{title}</Text>
              <Text
                style={[
                  s.body,
                  { color: '#eee5ff', lineHeight: 20, marginTop: 8 },
                ]}
              >
                {description}
              </Text>
            </View>
            <Icon name="arrow" />
          </View>
        </Gradient>
      </ImageBackground>
    </Pressable>
  );
}
export function Heading({ title }: { title: string }) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={s.label}>━ Your winter, reimagined</Text>
      <Text style={s.title}>{title}</Text>
    </View>
  );
}
export function Chips({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8 }}
    >
      {items.map(item => (
        <Pressable
          key={item}
          accessibilityRole="button"
          accessibilityState={{ selected: value === item }}
          onPress={() => onChange(item)}
          style={{
            paddingHorizontal: 17,
            paddingVertical: 13,
            borderWidth: 1,
            borderColor: item === value ? '#ae83ff' : colors.border,
            borderRadius: 25,
            backgroundColor: item === value ? '#2b1949' : 'transparent',
          }}
        >
          <Text style={s.body}>{item}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
export function Search({
  value,
  onChangeText,
  placeholder,
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
}) {
  return (
    <TextInput
      accessibilityLabel={placeholder}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      value={value}
      onChangeText={onChangeText}
      style={s.input}
    />
  );
}
export function Counter({
  value,
  onChange,
  max = 99,
  min = 1,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  min?: number;
}) {
  return (
    <View style={s.row}>
      <IconButton
        name="minus"
        label="Decrease quantity"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <Text style={[s.h3, { minWidth: 25, textAlign: 'center' }]}>{value}</Text>
      <IconButton
        name="plus"
        label="Increase quantity"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}
export function Panel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return <View style={[s.panel, style]}>{children}</View>;
}
