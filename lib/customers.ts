type Customer = {
  name: string;
  area?: string;
  story: string;
  photo?: { url: string; source: string; credit: string };
};

export const customers: Customer[] = [
  { name: 'J.N.N Institute of Engineering', area: 'Bulk dairy orders', story: 'J.N.N Institute of Engineering turns to RSS Dairy for bulk orders. We are proud to help meet the institute?s larger dairy requirements.', photo: { url: '/images/customers/jnn-engineering-campus.webp', source: 'https://www.collegebatch.com/4526-jnn-institute-of-engineering-campus-tour-thiruvallur', credit: 'CollegeBatch' } },
  { name: 'Kora Food Street', area: 'Anna Nagar', story: 'Kora Food Street brings independent food counters together in Anna Nagar. It is one of the Chennai food venues we are proud to count among our customers.', photo: { url: 'https://files.yappe.in/place/full/kora-food-street-3183374.webp', source: 'https://yappe.in/tamil-nadu/chennai/kora-food-street/264880', credit: 'Yappe' } },
  { name: 'Kora Food Carnival', area: 'Velachery', story: 'Known as Kora Karnival, this Velachery venue brings dining and entertainment under one roof. It is a separate stop in our customer network from Kora Food Street in Anna Nagar.', photo: { url: 'https://img.restaurantguru.com/r07e-Kora-Karnival-Kora-Food-Street-interior.jpg', source: 'https://restaurant-guru.in/Kora-Food-Street-Chennai', credit: 'Restaurant Guru' } },
  { name: 'Double Roti', area: 'Chennai', story: 'Double Roti is a Chennai burger bar and caf? with locations in Teynampet and Anna Nagar. We are proud to count it among the food businesses we serve.', photo: { url: '/images/customers/double-roti-chennai.jpg', source: 'https://www.wallpaper.com/travel/india/chennai/restaurants/double-roti', credit: 'Wallpaper*' } },
  { name: 'Sai Baba Temple ECR', area: 'Injambakkam', story: 'The Sai Baba Temple on East Coast Road is part of the community we serve. We are grateful to count it among our customers beyond our immediate neighbourhood.', photo: { url: 'https://2.bp.blogspot.com/_AJLN9CQdImM/TCIjAYl0BsI/AAAAAAAAJr4/Cfaz17xxrAY/s1600/6.jpg', source: 'https://www.shirdisaibabatemples.org/2010/05/injambakkam-shirdi-sai-baba-temple.html', credit: 'Shirdi Sai Baba Temple Information' } },
  { name: 'Rose Milk Raja', area: 'Maduravoyal', story: 'Rose Milk Raja opened its first outlet in Maduravoyal in 2018. We are proud to count this Chennai milkshake business among our dairy customers.', photo: {"url":"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/5b0a44697fe3196b947ab453a2fd86ea","source":"https://www.swiggy.com/restaurants/rose-milk-raja-royapettah-chennai-659622","credit":"Rose Milk Raja on Swiggy"} },
  { name: 'Sizzlewood by The Gun BBQ', area: 'Madhavaram, Chennai', story: 'Sizzlewood is The Gun BBQ?s restaurant in Madhavaram and one of the Chennai food businesses we serve.', photo: { url: '/images/customers/sizzlewood-interior.webp', source: 'https://gunbbq.com/', credit: 'The Gun BBQ' } },
];
