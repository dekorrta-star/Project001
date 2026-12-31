export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'features', label: 'Experience' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
] as const;

export type MenuCategory = 'starters' | 'mains' | 'desserts' | 'drinks';

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  tags?: string[];
}

export const MENU: Record<MenuCategory, { label: string; items: MenuItem[] }> = {
  starters: {
    label: 'Starters',
    items: [
      {
        name: 'Ember-Charred Olives',
        description: 'Warm marinated olives, orange zest, thyme, grilled sourdough',
        price: '$9',
      },
      {
        name: 'Burrata & Heirloom Tomato',
        description: 'Creamy burrata, heirloom tomato, basil oil, aged balsamic',
        price: '$14',
        tags: ['Vegetarian'],
      },
      {
        name: 'Smoked Carrot Hummus',
        description: 'Wood-roasted carrot hummus, dukkah, flatbread crisps',
        price: '$12',
        tags: ['Vegan'],
      },
      {
        name: 'Seared Scallops',
        description: 'Cauliflower purée, brown butter, toasted hazelnut',
        price: '$16',
      },
    ],
  },
  mains: {
    label: 'Mains',
    items: [
      {
        name: 'Wood-Fired Ribeye',
        description: '45-day aged ribeye, ember butter, charred shallot, watercress',
        price: '$38',
      },
      {
        name: 'Cedar Plank Salmon',
        description: 'Cedar-smoked salmon, fennel salad, citrus beurre blanc',
        price: '$29',
      },
      {
        name: 'Charred Cauliflower Steak',
        description: 'Harissa glaze, whipped tahini, pomegranate, crispy chickpeas',
        price: '$24',
        tags: ['Vegan'],
      },
      {
        name: 'Black Truffle Tagliatelle',
        description: 'Hand-cut pasta, truffle cream, aged parmesan, chives',
        price: '$27',
        tags: ['Vegetarian'],
      },
    ],
  },
  desserts: {
    label: 'Desserts',
    items: [
      {
        name: 'Burnt Basque Cheesecake',
        description: 'Caramelised top, vanilla bean, macerated berries',
        price: '$11',
      },
      {
        name: 'Dark Chocolate Ember Tart',
        description: '70% dark chocolate, smoked salt, olive oil crumb',
        price: '$12',
      },
      {
        name: 'Pistachio Olive Oil Cake',
        description: 'Pistachio crème, olive oil glaze, candied lemon',
        price: '$10',
      },
      {
        name: 'Affogato',
        description: 'Vanilla bean gelato, double espresso, amaretti crumble',
        price: '$8',
      },
    ],
  },
  drinks: {
    label: 'Drinks',
    items: [
      {
        name: 'Smoked Rosemary Fizz',
        description: 'Zero-proof botanical spirit, rosemary smoke, soda, lemon',
        price: '$10',
        tags: ['Mocktail'],
      },
      {
        name: 'Blood Orange Spritz',
        description: 'Blood orange, bitter botanicals, sparkling wine (or zero-proof)',
        price: '$9',
      },
      {
        name: 'Cucumber Mint Cooler',
        description: 'Cold-pressed cucumber, mint, lime, ginger soda',
        price: '$8',
        tags: ['Mocktail'],
      },
      {
        name: 'Fresh Juice Flight',
        description: 'Three seasonal cold-pressed juices, rotated weekly',
        price: '$12',
      },
    ],
  },
};

export interface GalleryImage {
  src: string;
  alt: string;
  span?: string;
}

export const GALLERY: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/2403392/pexels-photo-2403392.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Gourmet dish being plated in a dimly lit kitchen',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/5865244/pexels-photo-5865244.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Elegant plated dish on a dark plate, seen from above',
  },
  {
    src: 'https://images.pexels.com/photos/27381531/pexels-photo-27381531.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Sophisticated fish dish with sauce in a white dish',
  },
  {
    src: 'https://images.pexels.com/photos/5779787/pexels-photo-5779787.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Chef grilling over an open flame',
    span: 'md:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/28561584/pexels-photo-28561584.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Dessert served on fine porcelain with rich sauce',
  },
  {
    src: 'https://images.pexels.com/photos/24289213/pexels-photo-24289213.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Seafood dish with foam, herbs and microgreens',
  },
  {
    src: 'https://images.pexels.com/photos/27154273/pexels-photo-27154273.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Craft cocktail with rosemary garnish on a dark background',
  },
  {
    src: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Elegant restaurant table setting with candlelight',
    span: 'md:col-span-2',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The wood-fired tasting menu was extraordinary — every course arrived like a small piece of theatre. The room glows with warmth from the open flame.',
    name: 'Sample Guest A',
    detail: 'Sample review — placeholder text, not a real customer',
    rating: 5,
  },
  {
    quote:
      'Impeccable service and a beautiful space. The zero-proof drinks list was a wonderful surprise; the smoked rosemary fizz paired perfectly with dinner.',
    name: 'Sample Guest B',
    detail: 'Sample review — placeholder text, not a real customer',
    rating: 5,
  },
  {
    quote:
      'From the first amuse-bouche to the last dessert, everything felt considered and seasonal. We will absolutely return for a special occasion.',
    name: 'Sample Guest C',
    detail: 'Sample review — placeholder text, not a real customer',
    rating: 4,
  },
] as const;

export const PLACEHOLDERS = {
  phone: '+1 (000) 000-0000',
  whatsappUrl: 'https://wa.me/000000000000',
  email: 'hello@example.com',
  address: ['123 Demo Street, Suite 000', 'Sample City, SC 00000'],
  hours: [
    { days: 'Tuesday – Thursday', time: '5:00 PM – 10:00 PM' },
    { days: 'Friday – Saturday', time: '5:00 PM – 11:00 PM' },
    { days: 'Sunday', time: '12:00 PM – 8:00 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
} as const;
