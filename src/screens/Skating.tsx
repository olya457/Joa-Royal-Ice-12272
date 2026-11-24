import { MotionPressable as Pressable } from '../components/motion';
import { ResponsiveGrid } from '../components/ui';
import React, { useState } from 'react';
import { Alert, Image, Platform, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import rinks from '../data/rinks.json';
import { images } from '../data/images';
import {
  Back,
  DetailImage,
  Button,
  Counter,
  Heading,
  Hero,
  Page,
  Panel,
  s,
} from '../components/ui';
import { Props, Routes } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
import {
  bookingTotal,
  createId,
  dateKey,
  money,
  sessionDate,
  sessions,
} from '../utils/booking';
export function SkatingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  return (
    <Page>
      <Heading title={'Choose your ice\nexperience.'} />
      <Hero
        image="royal-grand-rink.png"
        badge="The crown jewel of winter"
        title="Where every glide feels royal."
        description="Sparkling ice. Grand surroundings. Unforgettable moments."
        onPress={() => navigation.navigate('Rink', { id: rinks[0].id })}
      />
      <Panel>
        <Text style={[s.body, { textAlign: 'center' }]}>
          ❄ {rinks.length} unique arenas · Easy QR entry
        </Text>
      </Panel>
      <View style={{ gap: 10 }}>
        <Text style={s.label}>Find your perfect glide</Text>
        <Text style={s.h2}>Explore our ice arenas</Text>
        <Text style={s.body}>
          Extraordinary spaces. One unforgettable palace.
        </Text>
      </View>
      <ResponsiveGrid>
        {rinks.map(rink => (
          <View key={rink.id} style={s.card}>
            <Pressable
              onPress={() => navigation.navigate('Rink', { id: rink.id })}
            >
              <Image
                source={images[rink.image]}
                style={{ width: '100%', height: 200 }}
              />
              <View
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  backgroundColor: '#21132cce',
                  borderRadius: 20,
                  padding: 10,
                }}
              >
                <Text style={[s.small, { color: 'white' }]}>
                  {rink.tag.toUpperCase()}
                </Text>
              </View>
            </Pressable>
            <View style={{ padding: 17, gap: 14 }}>
              <Pressable
                onPress={() => navigation.navigate('Rink', { id: rink.id })}
              >
                <Text style={s.h2}>{rink.name}</Text>
              </Pressable>
              <Text style={s.body} numberOfLines={2}>
                {rink.description}
              </Text>
              <Text style={s.small}>
                ◷ {rink.duration} min ♧ Up to {rink.capacity} guests
              </Text>
              <View style={s.divider} />
              <View style={s.between}>
                <Text style={s.h3}>
                  {money(rink.price)}
                  <Text style={s.small}>
                    {' '}
                    / {rink.private ? 'session' : 'person'}
                  </Text>
                </Text>
                <Button
                  title="Book Now  →"
                  onPress={() =>
                    navigation.navigate('Booking', { id: rink.id })
                  }
                />
              </View>
            </View>
          </View>
        ))}
      </ResponsiveGrid>
      <Button
        secondary
        title="Rink rules, skate rental & safety tips  →"
        onPress={() => navigation.navigate('Rules')}
      />
    </Page>
  );
}
export function RinkScreen({ route, navigation }: Props<'Rink'>) {
  const rink = rinks.find(item => item.id === route.params.id)!;
  return (
    <Page>
      <Back label="Skating" onPress={() => navigation.goBack()} />
      <DetailImage source={images[rink.image]} />
      <Text style={s.label}>{rink.tag}</Text>
      <Text style={s.h2}>{rink.name}</Text>
      <Text style={s.body}>{rink.description}</Text>
      <Panel>
        <Text style={s.body}>
          {rink.duration} minutes · Up to {rink.capacity} guests ·{' '}
          {money(rink.price)}/{rink.private ? 'session' : 'person'}
        </Text>
      </Panel>
      <Text style={s.label}>The royal details</Text>
      <Text style={s.h2}>{rink.subtitle}</Text>
      <ResponsiveGrid>
        {rink.highlights.map(text => (
          <Text key={text} style={s.body}>
            ✓ {text}
          </Text>
        ))}
      </ResponsiveGrid>
      <Panel>
        <Text style={s.h3}>Before you skate</Text>
        <Text style={s.body}>{rink.safety}</Text>
        <Pressable onPress={() => navigation.navigate('Rules')}>
          <Text style={s.body}>Read rules & safety →</Text>
        </Pressable>
      </Panel>
      <Button
        title="Select Date & Time"
        onPress={() => navigation.navigate('Booking', { id: rink.id })}
      />
    </Page>
  );
}
export function BookingScreen({ route, navigation }: Props<'Booking'>) {
  const rink = rinks.find(item => item.id === route.params.id)!;
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [picker, setPicker] = useState(false);
  const [busy, setBusy] = useState(false);
  const { update } = useApp();
  const total = bookingTotal(rink.price, guests, rink.private);
  const reserve = () =>
    perform(async () => {
      if (
        !date ||
        !time ||
        sessionDate(dateKey(date), time).getTime() <= Date.now()
      ) {
        Alert.alert(
          'Select a future session',
          'Choose your date and an available future time.',
        );
        return;
      }
      setBusy(true);
      try {
        const ticket = {
          id: createId(),
          rinkId: rink.id,
          name: rink.name,
          date: dateKey(date),
          time,
          guests,
          total,
          used: false,
        };
        await update(data => ({ ...data, tickets: [ticket, ...data.tickets] }));
        navigation.replace('Receipt', { kind: 'ticket', id: ticket.id });
      } finally {
        setBusy(false);
      }
    });
  return (
    <Page>
      <Back label="Skating" onPress={() => navigation.goBack()} />
      <Text style={s.label}>Your next royal moment</Text>
      <Text style={s.h2}>Plan your ice experience</Text>
      <Text style={s.body}>{rink.name}</Text>
      <Panel>
        <Text style={s.h3}>01 · Select a date</Text>
        <Button
          secondary
          title={date ? date.toLocaleDateString() : 'Choose your date'}
          onPress={() => setPicker(!picker)}
        />
        {picker && (
          <>
            <DateTimePicker
              style={{ width: '100%', alignSelf: 'center' }}
              value={date || new Date()}
              minimumDate={new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              themeVariant="dark"
              onChange={(event, value) => {
                if (Platform.OS === 'android') {
                  setPicker(false);
                }
                if (event.type !== 'dismissed' && value) {
                  setDate(value);
                  setTime('');
                }
              }}
            />
            {Platform.OS === 'ios' && (
              <Button
                secondary
                title="Done"
                onPress={() => {
                  if (!date) {
                    setDate(new Date());
                  }
                  setPicker(false);
                }}
              />
            )}
          </>
        )}
        <Text style={[s.h3, { marginTop: 12 }]}>02 · Choose your session</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {sessions.map(value => (
            <View key={value} style={{ width: '30%', flexGrow: 1 }}>
              <Button
                title={value}
                secondary={time !== value}
                disabled={
                  !date ||
                  sessionDate(dateKey(date), value).getTime() <= Date.now()
                }
                onPress={() => setTime(value)}
              />
            </View>
          ))}
        </View>
        <View style={[s.between, { flexWrap: 'wrap', marginVertical: 16 }]}>
          <Text style={s.h3}>03 · Guests</Text>
          <Counter value={guests} onChange={setGuests} max={rink.capacity} />
        </View>
        <View style={s.divider} />
        <Text style={s.body}>
          {rink.name} · {rink.duration} minutes
        </Text>
        <Text style={s.body}>
          {date ? dateKey(date) : 'Date not selected'} ·{' '}
          {time || 'Select a time'} · {guests} guests
        </Text>
        <View style={s.between}>
          <Text style={s.h2}>Total</Text>
          <Text style={s.h2}>{money(total)}</Text>
        </View>
        <Text style={s.small}>
          Saved on this device. Confirm availability and payment with the venue;
          this app does not submit a reservation.
        </Text>
        <Button
          title={busy ? 'Saving…' : 'Generate Booking QR'}
          disabled={busy || !date || !time}
          onPress={reserve}
        />
      </Panel>
    </Page>
  );
}
