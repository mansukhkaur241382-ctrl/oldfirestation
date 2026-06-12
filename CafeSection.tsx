export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'bakery' | 'brewery' | 'cafe' | 'kitchen';
  tags: string[]; // e.g., ['Organic', 'Vegan', 'Local', 'Sourdough', 'Gluten-Free']
  available: boolean;
  image?: string;
  // Detail keys
  abv?: number; // for beers
  style?: string; // for beers
  origin?: string; // for coffee / tea
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface DogRegistration {
  dogName: string;
  breed: string;
  ownerName: string;
  visitDate: string;
  timeSlot: string;
}

export interface Booking {
  id: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  notes?: string;
}
