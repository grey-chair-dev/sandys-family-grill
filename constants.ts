
import { MenuItem, Hours } from './types';

export const BUSINESS_NAME = "Sandy's Family Grill";
export const ADDRESS = "227 West Main St Suite B, Owensville, OH 45160";
export const PHONE = "(513) 735-2024";
export const MAPS_URL = "https://share.google/Pu4qGCnCh5FZPMSHm";
export const LOGO_URL = "https://5mv1bsrhaydw28pq.public.blob.vercel-storage.com/greychair/sandysfamilygrill-logo";
export const FACEBOOK_URL = "https://www.facebook.com/61572799600041/";

export const WEEKLY_HOURS: Hours[] = [
  { day: 'Monday', open: '7:00 AM', close: '8:00 PM' },
  { day: 'Tuesday', open: '7:00 AM', close: '8:00 PM' },
  { day: 'Wednesday', open: '7:00 AM', close: '8:00 PM' },
  { day: 'Thursday', open: '7:00 AM', close: '8:00 PM' },
  { day: 'Friday', open: '7:00 AM', close: '9:00 PM' },
  { day: 'Saturday', open: '6:30 AM', close: '9:00 PM' },
  { day: 'Sunday', open: '6:30 AM', close: '2:00 PM' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  { id: 'st1', name: "Pickle Fries", description: "Crispy breaded pickle strips with ranch.", price: "7.99", category: 'Starters' },
  { id: 'st2', name: "Cheese Curds", description: "Fried Wisconsin cheese curds.", price: "8.99", category: 'Starters', popular: true },
  { id: 'st3', name: "Onion Rings", description: "Thick cut beer-battered.", price: "7.99", category: 'Starters' },
  { id: 'st4', name: "Mozzarella Sticks", description: "Classic breaded cheese sticks.", price: "7.99", category: 'Starters' },
  { id: 'st5', name: "Fried Mushrooms", description: "Breaded and deep fried.", price: "7.99", category: 'Starters' },
  { id: 'st6', name: "Mini Corn Dogs", description: "Bite-sized honey battered.", price: "7.99", category: 'Starters' },
  { id: 'st7', name: "Loaded Fries", description: "Topped with cheese and bacon.", price: "8.49", category: 'Starters', popular: true },
  { id: 'st8', name: "Chicken Bacon Ranch Tots", description: "Crispy tots with the works.", price: "8.49", category: 'Starters' },
  { id: 'st9', name: "Pizza Bread", description: "One topping included.", price: "5.95", category: 'Starters' },
  { id: 'st10', name: "Sandy's Sampler", description: "Your choice of 3 appetizers.", price: "14.95", category: 'Starters' },

  // Sandwiches
  { id: 'sw1', name: "Chicken Sandwich", description: "Crispy breaded chicken, lettuce, tomato, pickle & mayo.", price: "8.49", category: 'Sandwiches' },
  { id: 'sw2', name: "Hamburger", description: "Lettuce, tomato, pickle, onion & mayo.", price: "7.49", category: 'Sandwiches' },
  { id: 'sw3', name: "Cheeseburger", description: "Lettuce, tomato, pickle, onion & mayo.", price: "8.49", category: 'Sandwiches', popular: true },
  { id: 'sw4', name: "Bacon Cheeseburger", description: "Bacon, lettuce, tomato, pickle, onion & mayo.", price: "9.49", category: 'Sandwiches' },
  { id: 'sw5', name: "Double Cheeseburger", description: "Two patties, lettuce, tomato, pickle, onion & mayo.", price: "10.49", category: 'Sandwiches' },
  { id: 'sw6', name: "Richie's BBQ Burger", description: "Bacon, cheese, onion ring & BBQ sauce.", price: "9.49", category: 'Sandwiches', popular: true },
  { id: 'sw7', name: "BLT", description: "Bacon, lettuce, tomato & mayo.", price: "7.99", category: 'Sandwiches' },
  { id: 'sw8', name: "Italian Sub", description: "Ham, salami, pepperoni, lettuce, onion, cheese & homemade dressing.", price: "8.99", category: 'Sandwiches' },

  // Hoagies
  { id: 'hg1', name: "Steak Hoagie", description: "Mushroom or Pizza sauce, pickle, onion.", price: "8.99", category: 'Hoagies', popular: true },
  { id: 'hg2', name: "BBQ Bacon Steak Hoagie", description: "BBQ sauce, bacon, pickle, onion.", price: "9.49", category: 'Hoagies' },
  { id: 'hg3', name: "Fish Hoagie", description: "Cod fish, melted cheese & tartar sauce.", price: "8.99", category: 'Hoagies' },
  { id: 'hg4', name: "Chicken Tender Hoagie", description: "Mayo, lettuce, pickles, tomato.", price: "8.99", category: 'Hoagies' },
  { id: 'hg5', name: "Hot Ham & Cheese", description: "Lettuce, tomato & mayo.", price: "8.99", category: 'Hoagies' },

  // Wings & Favorites
  { id: 'wg1', name: "Boneless Wings (10)", description: "Buffalo or BBQ.", price: "11.49", category: 'Wings' },
  { id: 'wg2', name: "Bone In Wings (10)", description: "Buffalo or BBQ.", price: "13.49", category: 'Wings', popular: true },
  { id: 'fv1', name: "Chicken Tenders & Fries", description: "Breaded strips with golden fries.", price: "10.49", category: 'Favorites' },
  { id: 'fv2', name: "Chicken Quesadilla", description: "Grilled chicken and melted cheese.", price: "9.95", category: 'Favorites' },

  // Sides
  { id: 'sd1', name: "French Fries", description: "Classic cut potatoes.", price: "2.99", category: 'Sides' },
  { id: 'sd2', name: "Tater Tots", description: "Golden shredded potato bites.", price: "2.99", category: 'Sides' },
  { id: 'sd3', name: "Onion Rings", description: "Thick and crispy.", price: "3.19", category: 'Sides' },
  { id: 'sd4', name: "Homemade Cole Slaw", description: "Fresh and creamy.", price: "3.19", category: 'Sides' },

  // Beverages
  { id: 'bv1', name: "Soft Drinks", description: "Variety of fountain sodas.", price: "3.09", category: 'Beverages' },
  { id: 'bv2', name: "Bottle Water", description: "Refreshing spring water.", price: "1.49", category: 'Beverages' },
  { id: 'bv3', name: "Coffee", description: "Hot and fresh.", price: "2.99", category: 'Beverages' },
];
