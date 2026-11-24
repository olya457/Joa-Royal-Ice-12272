import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppProvider, useApp } from '../src/state/AppContext';
import { bookingTotal, dateKey, sessionDate } from '../src/utils/booking';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(undefined),
}));

let app: ReturnType<typeof useApp>;
function Probe() {
  app = useApp();
  return null;
}

beforeEach(() => jest.clearAllMocks());

test('starts empty and serializes concurrent cart updates without losing items', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(app.data.tickets).toEqual([]);
  expect(app.data.orders).toEqual([]);
  expect(app.ready).toBe(true);
  await act(async () => {
    await Promise.all([
      app.update(data => ({ ...data, cart: { ...data.cart, burger: 1 } })),
      app.update(data => ({ ...data, cart: { ...data.cart, tea: 2 } })),
    ]);
  });
  expect(app.data.cart).toEqual({ burger: 1, tea: 2 });
  expect(
    JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[1][1]).cart,
  ).toEqual({ burger: 1, tea: 2 });
  await act(async () => renderer!.unmount());
});

test('failed writes leave state intact and subsequent writes can recover', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(
    new Error('Disk full'),
  );
  await act(async () => {
    await expect(
      app.update(data => ({ ...data, completed: ['lesson-0'] })),
    ).rejects.toThrow('Disk full');
  });
  expect(app.data.completed).toEqual([]);
  await act(async () => {
    await app.update(data => ({ ...data, saved: ['lesson-1'] }));
  });
  expect(app.data.saved).toEqual(['lesson-1']);
  await act(async () => renderer!.unmount());
});

test('restores saved user progress', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
    JSON.stringify({
      onboarded: true,
      tickets: [],
      orders: [],
      cart: { 'food-0': 2 },
      saved: ['lesson-0'],
      completed: ['lesson-0'],
    }),
  );
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(app.data.onboarded).toBe(true);
  expect(app.data.cart['food-0']).toBe(2);
  expect(app.data.completed).toEqual(['lesson-0']);
  await act(async () => renderer!.unmount());
});

test('private sessions have one flat price and dates retain local calendar days', () => {
  expect(bookingTotal(18, 3, false)).toBe(54);
  expect(bookingTotal(120, 8, true)).toBe(120);
  expect(dateKey(new Date(2026, 10, 24, 0, 10))).toBe('2026-11-24');
  expect(sessionDate('2026-11-24', '14:00').getHours()).toBe(14);
});

test('migrates existing storage and persists resource bookmarks without changing lesson progress', async () => {
  const original = {
    onboarded: true,
    tickets: [],
    orders: [],
    cart: {},
    saved: ['lesson-0'],
    completed: ['lesson-0'],
  };
  (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
    JSON.stringify(original),
  );
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(app.data.savedResources).toEqual([]);
  await act(async () => {
    await app.update(data => ({ ...data, savedResources: ['first-day'] }));
  });
  const persisted = (AsyncStorage.setItem as jest.Mock).mock.calls[0][1];
  await act(async () => renderer!.unmount());
  (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(persisted);
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(app.data.savedResources).toEqual(['first-day']);
  expect(app.data.completed).toEqual(['lesson-0']);
  await act(async () => renderer!.unmount());
});
