
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Starters' | 'Sandwiches' | 'Hoagies' | 'Wings' | 'Favorites' | 'Sides' | 'Beverages';
  popular?: boolean;
}

export interface Hours {
  day: string;
  open: string;
  close: string;
  isClosed?: boolean;
}

export type AppView = 'Home' | 'Menu' | 'Hours' | 'Location' | 'Story';
