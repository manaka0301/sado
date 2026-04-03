export type ChakaiEvent = {
  id: number;
  name: string;
  date: string;
  time: string;
  prefecture: string;
  venue: string;
  address: string;
  google_map_url: string;
  school: string;
  price: number;
  capacity: number;
  organizer: string;
  contact_email: string;
  website_url: string;
  description: string;
  dress_code: string;
  belongings: string;
  beginner_friendly?: boolean;
  /** true for user-created events stored in localStorage */
  isUserCreated?: boolean;
};

const STORAGE_KEY = "chakai-user-events";

export function loadUserEvents(): ChakaiEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUserEvents(events: ChakaiEvent[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export function addUserEvent(
  event: Omit<ChakaiEvent, "id" | "isUserCreated">
): ChakaiEvent {
  const events = loadUserEvents();
  const newEvent: ChakaiEvent = {
    ...event,
    id: Date.now(),
    isUserCreated: true,
  };
  events.push(newEvent);
  saveUserEvents(events);
  return newEvent;
}

export function updateUserEvent(
  id: number,
  updates: Partial<Omit<ChakaiEvent, "id" | "isUserCreated">>
): void {
  const events = loadUserEvents();
  const idx = events.findIndex((e) => e.id === id);
  if (idx !== -1) {
    events[idx] = { ...events[idx], ...updates };
    saveUserEvents(events);
  }
}

export function deleteUserEvent(id: number): void {
  const events = loadUserEvents().filter((e) => e.id !== id);
  saveUserEvents(events);
}

export function getUserEvent(id: number): ChakaiEvent | undefined {
  return loadUserEvents().find((e) => e.id === id);
}

export const PREFECTURES = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県",
  "静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県",
  "奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県",
  "熊本県","大分県","宮崎県","鹿児島県","沖縄県",
];

export const SCHOOLS = ["表千家", "裏千家", "武者小路千家", "その他"];
