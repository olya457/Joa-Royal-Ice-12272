import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
export type Ticket = {
  id: string;
  rinkId: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  total: number;
  used: boolean;
};
export type Order = {
  id: string;
  created: string;
  pickup: string;
  table: string;
  total: number;
  items: { id: string; name: string; quantity: number; price: number }[];
};
type Data = {
  onboarded: boolean;
  cart: Record<string, number>;
  tickets: Ticket[];
  orders: Order[];
  completed: string[];
  saved: string[];
  savedResources: string[];
};
const empty: Data = {
  onboarded: false,
  cart: {},
  tickets: [],
  orders: [],
  completed: [],
  saved: [],
  savedResources: [],
};
const key = '@royal-ice/v1';
const Context = createContext<{
  data: Data;
  ready: boolean;
  update: (fn: (data: Data) => Data) => Promise<void>;
}>({ data: empty, ready: false, update: async () => {} });
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Data>(empty);
  const [ready, setReady] = useState(false);
  const current = useRef(empty);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(raw => {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (
            !Array.isArray(parsed.tickets) ||
            !Array.isArray(parsed.orders) ||
            !Array.isArray(parsed.saved) ||
            !Array.isArray(parsed.completed) ||
            !parsed.cart ||
            typeof parsed.onboarded !== 'boolean'
          ) {
            throw new Error('Invalid storage');
          }
          current.current = {
            ...empty,
            ...parsed,
            savedResources: Array.isArray(parsed.savedResources)
              ? parsed.savedResources.filter(
                  (id: unknown) => typeof id === 'string',
                )
              : [],
          };
          setData(current.current);
        }
        setReady(true);
      })
      .catch(() =>
        Alert.alert(
          'Storage unavailable',
          'Your saved information could not be loaded. Please reopen the app to retry.',
        ),
      );
  }, []);
  const update = (fn: (value: Data) => Data) => {
    const next = queue.current.then(async () => {
      const value = fn(current.current);
      await AsyncStorage.setItem(key, JSON.stringify(value));
      current.current = value;
      setData(value);
    });
    queue.current = next.catch(() => {});
    return next;
  };
  return (
    <Context.Provider value={{ data, ready, update }}>
      {children}
    </Context.Provider>
  );
}
export const useApp = () => useContext(Context);
export const perform = async (action: () => Promise<void>) => {
  try {
    await action();
  } catch {
    Alert.alert(
      'Unable to save',
      'Please try again. Your changes have not been saved.',
    );
  }
};
