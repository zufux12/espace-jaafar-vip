export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'main' | 'starter' | 'dessert' | 'drink';
}

export interface ReservationData {
  name: string;
  phone: string;
  people: number;
  date: string;
  notes: string;
  receiptImage?: string | null;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}