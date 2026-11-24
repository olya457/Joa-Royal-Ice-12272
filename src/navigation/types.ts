import { NativeStackScreenProps } from '@react-navigation/native-stack';
export type Routes = {
  Library: undefined;
  Resource: { id: string };
  Tabs:
    | {
        screen?: 'Skating' | 'Cafe' | 'Activities' | 'Academy' | 'Map';
        params?: { selectedId?: string };
      }
    | undefined;
  Rink: { id: string };
  Booking: { id: string };
  Receipt: { id: string; kind: 'ticket' | 'order' };
  Tickets: undefined;
  Orders: undefined;
  Food: { id: string };
  Cart: undefined;
  Activity: { id: string };
  Lesson: { id: string };
  Saved: undefined;
  Settings: undefined;
  Rules: undefined;
};
export type Props<T extends keyof Routes> = NativeStackScreenProps<Routes, T>;
