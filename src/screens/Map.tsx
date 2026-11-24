import { MotionPressable as Pressable } from '../components/motion';
import { ResponsiveGrid } from '../components/ui';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Gradient as LinearGradient } from '../components/ui';
import {
  Button,
  Chips,
  colors,
  Heading,
  Icon,
  IconButton,
  Page,
  Panel,
  s,
  Search,
} from '../components/ui';
import rinks from '../data/rinks.json';
import activities from '../data/activities.json';
import { images } from '../data/images';
import { useLayout } from '../hooks/useLayout';
import { Routes } from '../navigation/types';
const locations = [
  ...rinks.map(item => ({
    id: item.id,
    name: item.name,
    category: 'Ice Rinks',
    image: item.image,
  })),
  {
    id: 'cafe',
    name: 'Winter Cafe',
    category: 'Food',
    image: 'royal-vip-lounge.png',
  },
  ...activities.map(item => ({
    id: item.id,
    name: item.name,
    category: 'Attractions',
    image: item.image,
  })),
  ...[
    'Skate Rental',
    'Changing Rooms',
    'Restrooms',
    'First Aid Station',
    'Main Entrance',
  ].map((name, index) => ({
    id: `facility-${index}`,
    name,
    category: 'Facilities',
    image: '',
  })),
];
export function MapScreen() {
  const { wide, height, width, gutter, maxWidth } = useLayout();
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const route = useRoute<RouteProp<{ Map: { selectedId?: string } }, 'Map'>>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState('');
  const [zoom, setZoom] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(
    Math.min(width, maxWidth) - gutter * 2 - 2,
  );
  const canvasWidth = viewportWidth * zoom;
  const mapPadding = 12 * zoom;
  const mapGap = 10 * zoom;
  const cellWidth = (canvasWidth - mapPadding * 2 - 8 - mapGap) / 2;
  const cellHeight = 100 * zoom;
  const page = useRef<ScrollView>(null);
  const handledLocation = useRef<string | undefined>(undefined);
  const vertical = useRef<ScrollView>(null);
  const horizontal = useRef<ScrollView>(null);
  const filtered = locations.filter(
    item =>
      (category === 'All' || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase()),
  );
  const item = locations.find(value => value.id === selected);
  const select = useCallback(
    (id: string) => {
      setSelected(id);
      page.current?.scrollTo({ y: 180, animated: true });
      const index = locations.findIndex(value => value.id === id);
      vertical.current?.scrollTo({
        y: mapPadding + Math.floor(index / 2) * (cellHeight + mapGap),
        animated: true,
      });
      horizontal.current?.scrollTo({
        x: Math.max(
          0,
          Math.min(
            canvasWidth - viewportWidth,
            mapPadding +
              (index % 2) * (cellWidth + mapGap) +
              cellWidth / 2 -
              viewportWidth / 2,
          ),
        ),
        animated: true,
      });
    },
    [mapPadding, cellHeight, mapGap, canvasWidth, viewportWidth, cellWidth],
  );
  useEffect(() => {
    horizontal.current?.scrollTo({ x: 0, animated: false });
  }, [viewportWidth, zoom]);
  useEffect(() => {
    if (
      route.params?.selectedId &&
      route.params.selectedId !== handledLocation.current
    ) {
      handledLocation.current = route.params.selectedId;
      setCategory('All');
      setQuery('');
      select(route.params.selectedId);
    }
  }, [route.params?.selectedId, select]);
  return (
    <Page scrollRef={page}>
      <Heading title={'Explore the royal\npalace.'} />
      <Search
        value={query}
        onChangeText={setQuery}
        placeholder="Search palace locations"
      />
      <Chips
        items={['All', 'Ice Rinks', 'Attractions', 'Food', 'Facilities']}
        value={category}
        onChange={setCategory}
      />
      <Text style={s.small}>
        Palace overview · Schematic map, without live GPS.
      </Text>
      <View
        onLayout={event =>
          setViewportWidth(Math.max(1, event.nativeEvent.layout.width - 2))
        }
        style={[
          s.card,
          { height: Math.min(wide ? 620 : 420, Math.max(260, height * 0.6)) },
        ]}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 8,
            borderBottomWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text style={[s.small, { marginLeft: 8 }]}>
            Palace map · {Math.round(zoom * 100)}%
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <IconButton
              name="minus"
              label="Zoom out"
              disabled={zoom <= 1}
              onPress={() => setZoom(value => Math.max(1, value - 0.2))}
            />
            <IconButton
              name="plus"
              label="Zoom in"
              disabled={zoom >= 2}
              onPress={() => setZoom(value => Math.min(2, value + 0.2))}
            />
          </View>
        </View>
        <ScrollView ref={vertical} nestedScrollEnabled style={{ flex: 1 }}>
          <ScrollView
            ref={horizontal}
            horizontal
            nestedScrollEnabled
            scrollEnabled={zoom > 1}
          >
            <View
              style={{
                width: canvasWidth,
                padding: mapPadding,
                gap: mapGap,
                backgroundColor: '#231630',
                flexDirection: 'row',
                flexWrap: 'wrap',
                borderWidth: 4,
                borderColor: '#54376e',
                borderRadius: 24,
              }}
            >
              {locations.map(location => (
                <Pressable
                  key={location.id}
                  onPress={() => setSelected(location.id)}
                  accessibilityRole="button"
                  accessibilityLabel={location.name}
                  style={{
                    width: cellWidth,
                    height: cellHeight,
                    opacity: filtered.some(value => value.id === location.id)
                      ? 1
                      : 0.22,
                  }}
                >
                  <LinearGradient
                    colors={
                      location.id === selected
                        ? ['#a338ff', '#7f18ef']
                        : ['#705091', '#3c2857']
                    }
                    style={{
                      flex: 1,
                      borderRadius: 13,
                      borderWidth: 1,
                      borderColor: '#a88ac4',
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: 10,
                      gap: 8,
                    }}
                  >
                    <Icon
                      size={23 * zoom}
                      name={
                        location.category === 'Ice Rinks'
                          ? 'Skating'
                          : location.category === 'Food'
                          ? 'Cafe'
                          : location.category === 'Attractions'
                          ? 'Activities'
                          : 'Map'
                      }
                    />
                    <Text
                      style={[
                        s.small,
                        {
                          color: 'white',
                          textAlign: 'center',
                          fontSize: 12 * zoom,
                          lineHeight: 18 * zoom,
                        },
                      ]}
                    >
                      {location.name}
                    </Text>
                  </LinearGradient>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </ScrollView>
      </View>
      {item && (
        <Panel style={{ backgroundColor: colors.panel }}>
          <View style={s.row}>
            {!!item.image && (
              <Image
                source={images[item.image]}
                style={{ width: 72, height: 72, borderRadius: 14 }}
              />
            )}
            <View style={s.flex}>
              <Text style={s.small}>{item.category}</Text>
              <Text style={s.h3}>{item.name}</Text>
              <Text style={s.body}>
                Confirm opening hours with venue staff.
              </Text>
            </View>
            <IconButton
              name="close"
              label="Close location"
              onPress={() => setSelected('')}
            />
          </View>
          {item.category !== 'Facilities' && (
            <Button
              title="View Details"
              onPress={() => {
                if (item.category === 'Ice Rinks') {
                  navigation.navigate('Rink', { id: item.id });
                } else if (item.category === 'Attractions') {
                  navigation.navigate('Activity', { id: item.id });
                } else {
                  navigation.navigate('Tabs', { screen: 'Cafe' });
                }
              }}
            />
          )}
        </Panel>
      )}
      <Text style={s.h3}>Find your way</Text>
      {!filtered.length && <Text style={s.body}>No locations found.</Text>}
      <ResponsiveGrid>
        {filtered.map(location => (
          <Pressable
            key={location.id}
            onPress={() => select(location.id)}
            style={[
              s.row,
              {
                borderWidth: 1,
                borderColor:
                  selected === location.id ? colors.accent : colors.border,
                borderRadius: 14,
                padding: 16,
              },
            ]}
          >
            <Icon name="Map" />
            <Text style={[s.body, s.flex, { color: colors.text }]}>
              {location.name}
            </Text>
            <Icon name="arrow" size={18} />
          </Pressable>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
