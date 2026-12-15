import { productPhotos } from './photos';

export const CATEGORIES = ['Signature', 'Classic', 'Spicy'];

// Starting menu. `price` is a number: format it only when displaying (price.toFixed(2)).
// `available: false` = sold out today (still listed, greyed out, can't be ordered).
export const initialMenu = [
  { id: 1, title: 'Truffle', price: 68, description: 'Best Seller. You know.', image: productPhotos.truffle, category: 'Signature', tag: 'Best seller', available: true },
  { id: 2, title: 'Meat La Pinyo', price: 52, description: 'Minced beef pizza with bolognese and pickled chili.', image: productPhotos.meatLaPinyo, category: 'Spicy', tag: 'New', available: true },
  { id: 3, title: 'Pineapple', price: 48, description: 'Smoked duck with fresh pineapples.', image: productPhotos.pineapple, category: 'Signature', available: true },
  { id: 4, title: 'Pepperoni', price: 48, description: 'Beef pepperoni, enough said.', image: productPhotos.pepperoni, category: 'Classic', available: true },
  { id: 5, title: 'Hot Wings', price: 48, description: 'Chicken with hot sauce.', image: productPhotos.hotWings, category: 'Spicy', available: false },
  { id: 6, title: 'Margherita', price: 48, description: 'Mozzarella, tomato pulp, and basil.', image: productPhotos.margherita, category: 'Classic', available: true },
];
