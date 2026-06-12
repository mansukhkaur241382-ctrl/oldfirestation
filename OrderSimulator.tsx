import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- BAKERY ---
  {
    id: 'bakery-1',
    name: 'Salford Wild Country Sourdough',
    description: 'Our signature slow-fermented (36-hour) loaf, baked fresh at 5:00 AM. Made with 100% organic locally milled stoneground flour, wild yeasts, water, and sea salt.',
    price: 4.50,
    category: 'bakery',
    tags: ['Organic', 'Sourdough', 'Vegan', 'Local'],
    available: true
  },
  {
    id: 'bakery-2',
    name: 'Ancient Spelt & Honey Loaf',
    description: 'Densely textured spelt sourdough rich in nutty flavor, sweetened with raw honey from Manchester bees.',
    price: 5.20,
    category: 'bakery',
    tags: ['Organic', 'Sourdough', 'Local'],
    available: true
  },
  {
    id: 'bakery-3',
    name: 'Rosemary & Sea Salt Sourdough Focaccia',
    description: 'Crispy, cloud-fluffy traditional Italian flatbread generously drizzled with cold-pressed organic rape-seed oil and fresh garden rosemary.',
    price: 3.80,
    category: 'bakery',
    tags: ['Organic', 'Vegan', 'Local'],
    available: true
  },
  {
    id: 'bakery-4',
    name: 'Twice-Baked Almond Croissant',
    description: 'Sourdough laminated pastry filled with luxurious frangipane paste, topped with toasted flaked almonds and light powdered sugar.',
    price: 3.60,
    category: 'bakery',
    tags: ['Fresh Daily'],
    available: true
  },
  {
    id: 'bakery-5',
    name: 'Cardamom & Cinnamon Bun',
    description: 'Our legendary Swedish-style braided bun. Soft, buttery, spiced bread coated with organic pearl sugar.',
    price: 3.40,
    category: 'bakery',
    tags: ['Fresh Daily', 'Best Seller'],
    available: true
  },

  // --- COFFEE (CAFE) ---
  {
    id: 'cafe-1',
    name: 'House Espresso (Salford Blend)',
    description: 'Notes of dark chocolate, sweet stonefruits, and hazelnut. Directly traded and sustainably sourced from partners in Huila, Colombia.',
    price: 3.20,
    category: 'cafe',
    tags: ['Sustainable', 'Specialty'],
    available: true,
    origin: 'Huila, Colombia'
  },
  {
    id: 'cafe-2',
    name: 'Flat White',
    description: 'Double shot of our house espresso pulled over velvety steamed organic milk (or optional house-made oat milk).',
    price: 3.50,
    category: 'cafe',
    tags: ['Sustainable', 'Specialty'],
    available: true
  },
  {
    id: 'cafe-3',
    name: 'V60 Pour Over',
    description: 'Clean, light-bodied single origin coffee highlighting bright acidity and floral jasmine or bergamot notes.',
    price: 4.00,
    category: 'cafe',
    tags: ['Organic', 'Ethical', 'Specialty'],
    available: true,
    origin: 'Yirgacheffe, Ethiopia (Washed)'
  },
  {
    id: 'cafe-4',
    name: 'Lark Hill Cascara Iced Tea',
    description: 'Refreshing cold-brewed herbal tea made from dried premium coffee cherries, organic mint, and fresh lemon.',
    price: 3.60,
    category: 'cafe',
    tags: ['Sustainable', 'Zero Waste', 'Vegan'],
    available: true
  },

  // --- LARK HILL BREWERY (DRAFT CRAFT BEERS) ---
  {
    id: 'beer-1',
    name: 'Lark Hill "Station No. 1" Pale Ale',
    description: 'Our on-site flag-ship Pale Ale. Lightly haze-kissed with bright tropical fruit aromas from UK-grown Cascade and Archer hops.',
    price: 5.50,
    category: 'brewery',
    tags: ['On-site Brewery', 'Organic', 'Vegan'],
    available: true,
    abv: 4.2,
    style: 'Modern British Pale Ale'
  },
  {
    id: 'beer-2',
    name: 'Irwell River Red Rye IPA',
    description: 'Deep amber, medium-bodied rye IPA paying homage to Salford\'s industrial waterways. Spicy rye notes balanced by sweet citrus hops.',
    price: 5.80,
    category: 'brewery',
    tags: ['On-site Brewery', 'Vegan'],
    available: true,
    abv: 5.6,
    style: 'Rye IPA'
  },
  {
    id: 'beer-3',
    name: 'Salford Coal Hearth Porter',
    description: 'Rich, smooth roasted porter. Features coffee notes from our House Espresso grinds and a deep dark-chocolate finish.',
    price: 6.00,
    category: 'brewery',
    tags: ['On-site Brewery', 'Zero Waste', 'Best Seller'],
    available: true,
    abv: 4.8,
    style: 'Coffee Stout / Porter'
  },
  {
    id: 'beer-4',
    name: 'Sourdough Saison',
    description: 'A special farmhouse collaboration utilizing leftover end-of-day bread from our bakery to replace 20% of the barley. Zesty and crisp.',
    price: 5.90,
    category: 'brewery',
    tags: ['Circular Economy', 'On-site Brewery', 'Vegan'],
    available: true,
    abv: 5.1,
    style: 'Zero-Waste Farmhouse Saison'
  },

  // --- KITCHEN (ALL-DAY BRUNCH & EVENING) ---
  {
    id: 'kitchen-1',
    name: 'Wild Garlic Mushrooms on Toast',
    description: 'Foraged wild garlic and butter-sauteed woodland mushrooms over a thick, warm slice of grilled Salford Wild sourdough.',
    price: 9.50,
    category: 'kitchen',
    tags: ['Organic', 'Foraged', 'Local'],
    available: true
  },
  {
    id: 'kitchen-2',
    name: 'The Fire Station Shakshuka',
    description: 'Spiced organic tomatoes and bell pepper ragu, baked with two farm-fresh free-range eggs, served with plenty of sourdough for dipping.',
    price: 10.50,
    category: 'kitchen',
    tags: ['Organic', 'Free Range'],
    available: true
  },
  {
    id: 'kitchen-3',
    name: 'Salford Rarebit & Lark Hill Ale',
    description: 'Thick slice of spelt sourdough toasted with mature Montgomery cheddar cheese, local mustard, and a splash of Lark Hill Pale Ale.',
    price: 8.90,
    category: 'kitchen',
    tags: ['Local', 'Best Seller'],
    available: true
  },
  {
    id: 'kitchen-4',
    name: 'Lark Hill Beer-Battered Pickled Eggs',
    description: 'Cozy pub classic! Farm eggs pickled in-house, battered in Sourdough Saison, served crisp with wild garlic mayo.',
    price: 6.00,
    category: 'kitchen',
    tags: ['Organic', 'Local'],
    available: true
  }
];

export const SUPPLIERS = [
  {
    name: 'Mungoswells Organic Malt & Flour',
    location: 'East Lothian, Scotland',
    supply: 'Organic Stoneground Wheats & Craft Malts',
    desc: 'Unbleached, stoneground heritage grains that feed our decades-old Salford wild sourdough starter without compromising soil chemical health.'
  },
  {
    name: 'Direct Trade Huila Farmers',
    location: 'Huila, Colombia',
    supply: 'Sustainable Arabica Specialty Coffee Beans',
    desc: 'Paying 60% above Fairtrade minimum prices directly to high-altitude farming families, supporting organic coffee-cherry waste composting.'
  },
  {
    name: 'Irwell Valley Hop Cooperative',
    location: 'Salford Outskirts, UK',
    supply: 'Local Ethical Hops & Florals',
    desc: 'An urban and peri-urban community garden project growing ethical hops and foraged botanicals used dynamically in Lark Hill Brewery kegs.'
  }
];
