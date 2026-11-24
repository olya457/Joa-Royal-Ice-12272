export const money = (value: number) => `€${value.toFixed(2)}`;
export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    '0',
  )}-${String(date.getDate()).padStart(2, '0')}`;
export const sessions = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];
export const sessionDate = (date: string, time: string) =>
  new Date(`${date}T${time}:00`);
export const bookingTotal = (
  price: number,
  guests: number,
  isPrivate: boolean,
) => price * (isPrivate ? 1 : guests);
export const createId = () =>
  `RIP-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
