import React from 'react';
import { Alert, Text } from 'react-native';
import { Back, Button, Page, Panel, s } from '../components/ui';
import { Props } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
export function SettingsScreen({ navigation }: Props<'Settings'>) {
  const { update } = useApp();
  return (
    <Page>
      <Back label="Palace" onPress={() => navigation.goBack()} />
      <Text style={s.h2}>Settings</Text>
      <Button
        secondary
        title="Articles & Videos"
        onPress={() => navigation.navigate('Library')}
      />
      <Panel>
        <Text style={s.h3}>Joa Casino Royal Ice</Text>
        <Text style={s.body}>
          Your winter companion. Explore the palace, plan your visit, and learn
          to skate.
        </Text>
      </Panel>
      <Button
        secondary
        title="My Tickets"
        onPress={() => navigation.navigate('Tickets')}
      />
      <Button
        secondary
        title="My Orders"
        onPress={() => navigation.navigate('Orders')}
      />
      <Button
        secondary
        title="Saved Lessons"
        onPress={() => navigation.navigate('Saved')}
      />
      <Button
        secondary
        title="Rules & Safety"
        onPress={() => navigation.navigate('Rules')}
      />
      <Button
        secondary
        title="Replay Introduction"
        onPress={() =>
          perform(() => update(data => ({ ...data, onboarded: false })))
        }
      />
      <Panel>
        <Text style={s.h3}>Your data stays on this device</Text>
        <Text style={s.body}>
          Tickets, orders, cart items, and lesson progress are stored locally.
          No account or personal details are required. Removing the app may
          remove this information.
        </Text>
        <Button
          secondary
          title="Delete My Data"
          onPress={() =>
            Alert.alert(
              'Delete your saved data?',
              'This permanently removes your tickets, orders, cart, saved lessons, and progress from this device.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () =>
                    perform(() =>
                      update(data => ({
                        ...data,
                        tickets: [],
                        orders: [],
                        cart: {},
                        completed: [],
                        saved: [],
                        savedResources: [],
                      })),
                    ),
                },
              ],
            )
          }
        />
      </Panel>
    </Page>
  );
}
export function RulesScreen({ navigation }: Props<'Rules'>) {
  return (
    <Page>
      <Back label="Palace" onPress={() => navigation.goBack()} />
      <Text style={s.label}>A little preparation. A perfect day.</Text>
      <Text style={s.h2}>Rink rules & safety</Text>
      {[
        [
          'Before your session',
          'Arrive at least 15 minutes early. Wear warm, comfortable clothing and properly fitted ice skates. Ask venue staff about skate rental sizes and fees.',
        ],
        [
          'On the ice',
          'Follow the marked skating direction and staff instructions. Keep a safe distance from other skaters. Avoid sudden stops, excessive speed, and stopping in narrow sections.',
        ],
        [
          'Learning safely',
          'Begin slowly near the support railing. Keep your knees slightly bent and look ahead. Practice advanced moves only with a qualified instructor.',
        ],
        [
          'Children and attractions',
          'Supervise children and follow the posted age, height, and occupancy requirements. Stay inside designated areas and do not climb decorations or barriers.',
        ],
        [
          'If you need help',
          'Stop if you feel unsteady or tired. Contact venue staff for assistance or visit the First Aid Station shown on the palace overview.',
        ],
      ].map(([title, body]) => (
        <Panel key={title}>
          <Text style={s.h3}>{title}</Text>
          <Text style={s.body}>{body}</Text>
        </Panel>
      ))}
    </Page>
  );
}
