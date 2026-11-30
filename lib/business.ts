export const business = {
  name: 'RSS MILK AND DAIRY PRODUCTS',
  brand: 'RSS Milk & Dairy Products',
  owner: 'Lakshmi K',
  phones: ['9344314146', '9444335053'],
  whatsapp: '9344314146',
  address: ['GROUND FLOOR, NO.1/8 SSJL COMPLEX,', 'JANAPANCHATRAM KOOT ROAD,', 'ALINJIVAKKAM, CHENNAI, TAMIL NADU'],
  established: 2018,
  experience: '25+',
  serviceArea: 'Chennai',
  workingDays: '7 days a week',
  workingHours: '12 hours a day',
};

export const products = [
  { name: 'Fresh Cow Milk', eyebrow: 'Daily essential', description: 'A familiar, nourishing choice for everyday family routines.', icon: 'milk' },
  { name: 'Buffalo Milk', eyebrow: 'Daily essential', description: 'A rich dairy staple for homes and kitchen requirements.', icon: 'droplets' },
  { name: 'Ghee', eyebrow: 'Traditional favourite', description: 'A timeless kitchen essential for cooking and festive moments.', icon: 'jar' },
  { name: 'Butter', eyebrow: 'Traditional favourite', description: 'A much-loved dairy essential for everyday use.', icon: 'butter' },
  { name: 'Fresh Paneer', eyebrow: 'Kitchen essential', description: 'A versatile choice for home cooking and food businesses.', icon: 'paneer' },
  { name: 'Curd', eyebrow: 'Everyday favourite', description: 'A simple, familiar part of meals across Chennai homes.', icon: 'curd' },
];

export const whatsappMessage = 'Hello RSS Milk & Dairy Products, I would like to know more about your dairy products.';

export const getProductMessage = (product: string) => `Hello RSS Milk & Dairy Products, I am interested in ${product}. Please share availability and details.`;

export const whatsappUrl = (message: string) => `https://wa.me/91${business.whatsapp}?text=${encodeURIComponent(message)}`;
