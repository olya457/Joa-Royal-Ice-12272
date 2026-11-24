import { MotionPressable as Pressable } from '../components/motion';
import { ResponsiveGrid } from '../components/ui';
import React, { useState } from 'react';
import { Alert, Image, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Back,
  DetailImage,
  Button,
  Chips,
  colors,
  Counter,
  Heading,
  Hero,
  IconButton,
  Page,
  Panel,
  s,
  Search,
} from '../components/ui';
import { menu } from '../data/menu';
import { images } from '../data/images';
import { Props, Routes } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
import { createId, money } from '../utils/booking';
export function CafeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const { data, update } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = menu.filter(
    item =>
      (category === 'All' || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase()),
  );
  const count = Object.values(data.cart).reduce((a, b) => a + b, 0);
  const total = menu.reduce(
    (sum, item) => sum + item.price * (data.cart[item.id] || 0),
    0,
  );
  return (
    <Page>
      <Heading title={'Taste the winter\nmagic.'} />
      <Hero
        image="royal-vip-lounge.png"
        badge="Warm up. Indulge. Enjoy."
        title="A delicious little intermission."
        description="Warming drinks, royal treats, and something for everyone."
        onPress={() => navigation.navigate('Cart')}
      />
      <Text style={s.label}>A taste of the palace</Text>
      <Text style={s.h2}>Welcome to Winter Cafe</Text>
      <Text style={s.body}>
        Delicious meals, warming drinks, and delightful desserts for your winter
        adventure.
      </Text>
      <Search
        value={query}
        onChangeText={setQuery}
        placeholder="Find your next favorite"
      />
      <Chips
        items={['All', 'Royal Meals', 'Hot Drinks', 'Ice Desserts', 'Snacks']}
        value={category}
        onChange={setCategory}
      />
      {!filtered.length && (
        <Text style={s.body}>No dishes match your search.</Text>
      )}
      <ResponsiveGrid>
        {filtered.map(item => (
          <View key={item.id} style={[s.card, s.row, { padding: 12 }]}>
            <Pressable
              onPress={() => navigation.navigate('Food', { id: item.id })}
            >
              <Image
                source={images[item.image]}
                style={{ width: 86, height: 112, borderRadius: 12 }}
              />
            </Pressable>
            <View style={[s.flex, { gap: 5 }]}>
              <Pressable
                onPress={() => navigation.navigate('Food', { id: item.id })}
              >
                <Text style={s.h3}>{item.name}</Text>
                <Text style={s.small} numberOfLines={2}>
                  {item.description}
                </Text>
              </Pressable>
              <View style={s.between}>
                <Text style={s.h3}>{money(item.price)}</Text>
                <IconButton
                  name="plus"
                  label={`Add ${item.name}`}
                  disabled={(data.cart[item.id] || 0) >= 99}
                  onPress={() =>
                    perform(() =>
                      update(value => ({
                        ...value,
                        cart: {
                          ...value.cart,
                          [item.id]: Math.min(
                            99,
                            (value.cart[item.id] || 0) + 1,
                          ),
                        },
                      })),
                    )
                  }
                />
              </View>
            </View>
          </View>
        ))}
      </ResponsiveGrid>
      {count > 0 && (
        <Button
          title={`View Cart · ${count} items     ${money(total)} →`}
          onPress={() => navigation.navigate('Cart')}
        />
      )}
      <Button
        secondary
        title="My Orders"
        onPress={() => navigation.navigate('Orders')}
      />
    </Page>
  );
}
export function FoodScreen({ route, navigation }: Props<'Food'>) {
  const item = menu.find(value => value.id === route.params.id)!;
  const [quantity, setQuantity] = useState(1);
  const { update } = useApp();
  return (
    <Page>
      <Back label="Cafe" onPress={() => navigation.goBack()} />
      <DetailImage source={images[item.image]} />
      <Text style={s.label}>{item.category}</Text>
      <Text style={s.h2}>{item.name}</Text>
      <Text style={s.body}>{item.description}</Text>
      <Text style={s.h2}>{money(item.price)}</Text>
      <Panel>
        {!!item.portion && <Text style={s.body}>Portion: {item.portion}</Text>}
        <Text style={s.body}>Ingredients: {item.description}</Text>
        <Text style={s.body}>
          Allergen information: Ask cafe staff about ingredients and allergens
          before ordering.
        </Text>
      </Panel>
      <View style={s.between}>
        <Text style={s.h3}>Quantity</Text>
        <Counter value={quantity} onChange={setQuantity} />
      </View>
      <Button
        title={`Add to Cart · ${money(item.price * quantity)}`}
        onPress={() =>
          perform(async () => {
            await update(data => ({
              ...data,
              cart: {
                ...data.cart,
                [item.id]: Math.min(99, (data.cart[item.id] || 0) + quantity),
              },
            }));
            navigation.goBack();
          })
        }
      />
    </Page>
  );
}
export function CartScreen({ navigation }: Props<'Cart'>) {
  const { data, update } = useApp();
  const [pickup, setPickup] = useState('Cafe Pickup');
  const [table, setTable] = useState('');
  const [busy, setBusy] = useState(false);
  const items = menu.filter(item => data.cart[item.id] > 0);
  const total = items.reduce(
    (sum, item) => sum + item.price * data.cart[item.id],
    0,
  );
  const change = (id: string, quantity: number) =>
    perform(() =>
      update(value => {
        const cart = { ...value.cart };
        if (quantity) {
          cart[id] = quantity;
        } else {
          delete cart[id];
        }
        return { ...value, cart };
      }),
    );
  const checkout = () =>
    perform(async () => {
      if (pickup === 'Table Pickup Point' && !table.trim()) {
        Alert.alert('Table required', 'Enter your table number.');
        return;
      }
      setBusy(true);
      try {
        const order = {
          id: createId(),
          created: new Date().toISOString(),
          pickup,
          table: table.trim(),
          total,
          items: items.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: data.cart[item.id],
          })),
        };
        await update(value => ({
          ...value,
          orders: [order, ...value.orders],
          cart: {},
        }));
        navigation.replace('Receipt', { kind: 'order', id: order.id });
      } finally {
        setBusy(false);
      }
    });
  return (
    <Page>
      <Back label="Cafe" onPress={() => navigation.goBack()} />
      <Text style={s.label}>A delicious pause</Text>
      <Text style={s.h2}>Your shopping cart</Text>
      {!items.length ? (
        <Panel>
          <Text style={s.h2}>Something delicious is waiting.</Text>
          <Text style={s.body}>
            Your cart is empty. Explore our warming winter favorites.
          </Text>
          <Button
            title="Explore the menu"
            onPress={() => navigation.popTo('Tabs', { screen: 'Cafe' })}
          />
        </Panel>
      ) : (
        <>
          {items.map(item => (
            <Panel key={item.id}>
              <View style={s.row}>
                <Image
                  source={images[item.image]}
                  style={{ width: 64, height: 64, borderRadius: 12 }}
                />
                <View style={s.flex}>
                  <Text style={s.h3}>{item.name}</Text>
                  <Text style={s.body}>{money(item.price)} each</Text>
                </View>
                <IconButton
                  name="close"
                  label={`Remove ${item.name}`}
                  onPress={() => change(item.id, 0)}
                />
              </View>
              <View style={s.between}>
                <Counter
                  value={data.cart[item.id]}
                  onChange={value => change(item.id, value)}
                />
                <Text style={s.h3}>
                  {money(item.price * data.cart[item.id])}
                </Text>
              </View>
            </Panel>
          ))}
          <Text style={s.h3}>Where would you like to collect?</Text>
          <Chips
            items={['Cafe Pickup', 'Table Pickup Point']}
            value={pickup}
            onChange={setPickup}
          />
          {pickup === 'Table Pickup Point' && (
            <TextInput
              style={s.input}
              value={table}
              onChangeText={setTable}
              placeholder="Your table number"
              placeholderTextColor={colors.muted}
              accessibilityLabel="Table number"
              maxLength={20}
            />
          )}
          <View style={s.between}>
            <Text style={s.h2}>Total</Text>
            <Text style={s.h2}>{money(total)}</Text>
          </View>
          <Text style={s.small}>
            Your order is saved on this device. Show it to cafe staff to confirm
            and pay. It is not sent to the kitchen.
          </Text>
          <Button
            title={busy ? 'Saving…' : 'Generate Order QR'}
            disabled={busy}
            onPress={checkout}
          />
        </>
      )}
    </Page>
  );
}
