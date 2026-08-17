import { faker } from '@faker-js/faker';

export type Product = {
  id: string;
  name: string;
  price: number;
  size: string;
  condition: string;
  inclusions: string;
  image: string;
  isSoldOut: boolean;
};

export function generateMockProducts(count: number = 10): Product[] {
  // Gunakan seed agar datanya konsisten saat refresh (HMR)
  faker.seed(123);
  
  return Array.from({ length: count }).map(() => {
    const brands = ['Nike', 'Adidas', 'New Balance', 'Vans', 'Converse', 'Asics'];
    const models = ['Air Force 1', 'Dunk Low Panda', 'Samba OG', '550 White', 'Old Skool BW', 'Chuck 70s', 'Gel Kayano 14'];
    const brand = faker.helpers.arrayElement(brands);
    const model = faker.helpers.arrayElement(models);
    
    return {
      id: faker.string.uuid(),
      name: `${brand} ${model}`,
      price: parseInt(faker.commerce.price({ min: 150000, max: 2500000, dec: 0 })),
      size: faker.helpers.arrayElement(['39', '40', '41', '42', '42.5', '43', '44', '45']),
      condition: faker.helpers.arrayElement(['VNDS (9.5/10)', '8/10 Minus Reglue', 'Brand New (BNIB)', '7/10 Used']),
      inclusions: faker.helpers.arrayElement(['Fullset (Box + Tag)', 'Replace Box', 'Shoes Only (Batangan)', 'Box, Extra Laces']),
      image: `https://images.unsplash.com/photo-${faker.helpers.arrayElement([
        '1542291026-7eec264c27ff', // red nike
        '1551107696-a4b0c5a0d9a2', // converse
        '1608231387042-66d1773070a5', // black shoe
        '1595950653106-6c9ebd61f102', // sneakers
        '1600185365483-26d7a4cc0519', // jordan
      ])}?q=80&w=800&auto=format&fit=crop`,
      isSoldOut: faker.datatype.boolean({ probability: 0.25 })
    };
  });
}
