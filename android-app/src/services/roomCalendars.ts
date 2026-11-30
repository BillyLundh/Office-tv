/** Room calendar adapter and prototype configuration storage.
 * The UI consumes this small model so the embed source can later be swapped for Exchange data.
 */
export type RoomCalendar = {
  id: string;
  name: string;
  embedUrl: string;
};

export const DEFAULT_ROOM_CALENDARS: RoomCalendar[] = [
  { id: 'big-room', name: 'Big Room', embedUrl: '' },
  { id: 'small-room-1', name: 'Small Room 1', embedUrl: '' },
  { id: 'small-room-2', name: 'Small Room 2', embedUrl: '' },
  { id: 'small-room-3', name: 'Small Room 3', embedUrl: '' },
];

const STORAGE_KEY = 'qualipro-room-calendars';

export function loadRoomCalendars(): RoomCalendar[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!Array.isArray(saved)) return DEFAULT_ROOM_CALENDARS.map((room) => ({ ...room }));
    return DEFAULT_ROOM_CALENDARS.map((room) => {
      const value = saved.find((item): item is Partial<RoomCalendar> => Boolean(item) && typeof item === 'object' && item.id === room.id);
      return {
        ...room,
        name: typeof value?.name === 'string' && value.name.trim() ? value.name.trim() : room.name,
        embedUrl: typeof value?.embedUrl === 'string' ? value.embedUrl : '',
      };
    });
  } catch {
    return DEFAULT_ROOM_CALENDARS.map((room) => ({ ...room }));
  }
}

export function saveRoomCalendars(rooms: RoomCalendar[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
}

export function isGoogleCalendarEmbedUrl(value: string): boolean {
  return !value || /^https:\/\/calendar\.google\.com\/calendar\/embed\?/.test(value);
}
