import { products } from './business';

const photo = (name: string) => '/images/shop/' + name + '.webp';

function variants(prefix: string, entries: [string, string?][], image: string) {
  return entries.map(([size, packImage]) => ({
    id: prefix + '-' + size.replace(/\s+/g, '-'),
    size,
    image: photo(packImage ?? image),
  }));
}

function item(icon: string) {
  const product = products.find((entry) => entry.icon === icon);
  if (!product) throw new Error('Missing catalogue product ' + icon);
  return product;
}

const milkPacks: [string, string?][] = [
  ['500 ml', 'milk-500'],
  ['1 litre', 'milk-1l'],
  ['2 litres', 'milk-2l'],
  ['5 litres', 'milk-5l'],
  ['10 litres', 'milk-10l'],
];

export const shopGroups = [
  { id: 'milk', ...item('milk'), variants: variants('cow', milkPacks, 'milk-1l') },
  { id: 'milk', ...item('droplets'), variants: variants('buffalo', [
    ['500 ml', 'buffalo-500'], ['1 litre', 'buffalo'], ['2 litres', 'milk-2l'], ['5 litres', 'milk-5l'], ['10 litres', 'milk-10l'],
  ], 'buffalo') },
  { id: 'curd', ...item('curd'), variants: variants('curd', [['250 g'], ['500 g'], ['1 kg']], 'curd') },
  { id: 'paneer', ...item('paneer'), variants: variants('paneer', [['200 g'], ['500 g'], ['1 kg']], 'paneer') },
  { id: 'butter', ...item('butter'), variants: variants('butter', [['100 g'], ['250 g'], ['500 g']], 'butter') },
  { id: 'ghee', ...item('jar'), variants: variants('ghee', [['200 ml'], ['500 ml'], ['1 litre']], 'ghee') },
];

export const shopCategories = [
  { id: 'milk', name: 'Milk', image: photo('milk-1l') },
  { id: 'curd', name: 'Curd', image: photo('curd') },
  { id: 'paneer', name: 'Paneer', image: photo('paneer') },
  { id: 'butter', name: 'Butter', image: photo('butter') },
  { id: 'ghee', name: 'Ghee', image: photo('ghee') },
];

export const shopVariants = new Map(shopGroups.flatMap((group) => group.variants.map((variant) => [variant.id, { ...variant, name: group.name }] as const)));
