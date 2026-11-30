import { business, products } from './business';

export const chapters = [
  { id: 'home', label: 'Products' },
  { id: 'journey-people', label: 'People' },
  { id: 'journey-process', label: 'Process' },
] as const;

export const journeyImages = {
  customers: { src: '/images/journey/chennai-dairy-shop.webp', alt: 'A Chennai dairy shopkeeper handing a glass bottle of milk to a customer' },
  collection: { src: '/images/journey/milk-collection.webp', alt: 'Traditional steel milk churns at a dairy collection room' },
  handling: { src: '/images/journey/milk-handling.webp', alt: 'Fresh milk held in a steel ladle above a clean milk can' },
  essentials: { src: '/images/journey/dairy-essentials.webp', alt: 'Paneer, curd, ghee and butter beside a small milk pitcher' },
  table: { src: '/images/journey/everyday-table.webp', alt: 'A South Indian breakfast table with milk, curd, idli and ghee' },
  products: { src: '/images/journey/dairy-table.webp', alt: 'Milk, curd, paneer, butter and ghee arranged on a blue table' },
  origins: { src: '/images/journey/dairy-origins.webp', alt: 'An Indian dairy cow and water buffalo in a rural morning landscape' },
  preparation: { src: '/images/journey/dairy-preparation.webp', alt: 'Paneer curds draining through muslin over a steel bowl' },
  pour: { src: '/images/journey/fresh-milk.webp', alt: 'Fresh milk pouring from a steel vessel into a bowl' },
};

export const productShowcase = [
  { label: 'Milk', target: [47, 41], productKeys: ['milk', 'droplets'], note: 'Fresh cow milk for everyday routines and rich buffalo milk for traditional dairy needs.' },
  { label: 'Curd', target: [16, 57], productKeys: ['curd'], note: 'A familiar dairy staple for everyday meals.' },
  { label: 'Paneer', target: [61, 68], productKeys: ['paneer'], note: 'For home cooking and food businesses.' },
  { label: 'Butter', target: [29, 77], productKeys: ['butter'], note: 'Traditional dairy goodness for everyday use.' },
  { label: 'Ghee', target: [86, 53], productKeys: ['jar'], note: 'For everyday cooking and traditional recipes.' },
].map((item) => ({
  ...item,
  products: products.filter((product) => item.productKeys.includes(product.icon)),
}));

export const serviceAreas = [
  { name: business.serviceArea, description: 'Enquire to confirm availability for your address.' },
];

export const journeyMetrics = [
  { value: Number.parseInt(business.experience, 10), suffix: '+', label: 'Years of dairy experience' },
  { value: business.established, label: 'Established' },
  { value: Number.parseInt(business.workingDays, 10), label: 'Days a week' },
  { value: Number.parseInt(business.workingHours, 10), label: 'Hours a day' },
];

export const journeySteps = [
  { title: 'Cow & buffalo', detail: 'Cow milk and buffalo milk are two familiar beginnings in the Indian dairy tradition.', image: journeyImages.origins },
  { title: 'Fresh milk', detail: 'Fresh milk is the starting ingredient that connects the farm to the dairy kitchen.', image: journeyImages.pour },
  { title: 'Collection', detail: 'Collection brings milk from its source into the next stage of the dairy journey.', image: journeyImages.collection },
  { title: 'Careful handling', detail: 'Careful handling connects collection with preparation.', image: journeyImages.handling },
  { title: 'Dairy preparation', detail: 'Different methods shape milk into the textures and flavours we know.', image: journeyImages.preparation },
  { title: 'Dairy essentials', detail: 'Milk, curd, paneer, butter and ghee each find a place in the kitchen.', image: journeyImages.essentials },
  { title: 'Every table', detail: 'The journey continues in everyday meals, family traditions and food businesses.', image: journeyImages.table },
];
