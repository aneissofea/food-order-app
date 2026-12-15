// Photos live in /public/media. All are free-licensed (Unsplash / Pexels License):
// free for commercial use, no attribution required. We credit them in the footer anyway.
const media = (path) => `${process.env.PUBLIC_URL}/media/${path}`;

export const photos = {
  hero: media('stocks/eat-pizza-girls.png'), // flash-lit cheese pull party
  polaroid: media('stocks/feed-pizza.png'), // direct-flash night shot
  spread: media('products/flashed-pizza-photo.png'), // checkered tablecloth spread
  orange: media('stocks/pizza-on-a-background.png'), // slices on orange
};

export const productPhotos = {
  truffle: media('products/truffle.png'),
  meatLaPinyo: media('products/meat-la-pinyo.png'),
  pineapple: media('products/pineapple.png'),
  pepperoni: media('products/pepperoni.png'),
  margherita: media('products/margherita.png'),
  hotWings: media('products/flashed-pizza-photo.png'),
};

export const credits = [
  { who: 'Eric Nopanen', where: 'Unsplash', url: 'https://unsplash.com/photos/gefYFI0VnTw' },
  { who: 'Felipe Souza Melo', where: 'Pexels', url: 'https://www.pexels.com/photo/39998188/' },
  { who: 'No Revisions', where: 'Unsplash', url: 'https://unsplash.com/photos/jCvbQdgHxFo' },
  { who: 'Tamas Pap', where: 'Unsplash', url: 'https://unsplash.com/photos/XLmhRnV8yuc' },
  { who: 'Brelyn Bashrum', where: 'Unsplash', url: 'https://unsplash.com/photos/RqciGS0ypi0' },
  { who: 'Nadin Sh', where: 'Pexels', url: 'https://www.pexels.com/photo/20154166/' },
  { who: 'Chad Montano', where: 'Unsplash', url: 'https://unsplash.com/photos/MqT0asuoIcU' },
  { who: 'Alan Hardman', where: 'Unsplash', url: 'https://unsplash.com/photos/SU1LFoeEUkk' },
  { who: 'Natália Oliveira', where: 'Pexels', url: 'https://www.pexels.com/photo/23962811/' },
];
