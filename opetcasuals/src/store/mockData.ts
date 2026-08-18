import { faker } from '@faker-js/faker';

export type Product = {
  id: string;
  name: string;
  price: number;
  size?: string | null;
  minus?: string | null;
  plus?: string | null;
  images: string[];
  isSoldOut: boolean;
  shopeeLink?: string | null;
  whatsapp?: string | null;
};

export function generateMockProducts(count: number = 10): Product[] {
  faker.seed(999);
  
  return Array.from({ length: count }).map(() => {
    const brands = ['Nike', 'Adidas', 'New Balance', 'Vans', 'Converse'];
    const models = ['Air Force 1', 'Dunk Low Panda', 'Samba OG', '550 White', 'Old Skool BW', 'Chuck 70s'];
    
    // Logic Empty States (hide if null)
    const hasSize = faker.datatype.boolean({ probability: 0.9 });
    const hasMinus = faker.datatype.boolean({ probability: 0.5 });
    const hasPlus = faker.datatype.boolean({ probability: 0.8 });
    const hasShopee = faker.datatype.boolean({ probability: 0.85 });
    const hasCustomWa = faker.datatype.boolean({ probability: 0.2 });
    
    const numImages = faker.helpers.arrayElement([0, 1, 2, 3]);
    const imageBank = [
      '1542291026-7eec264c27ff',
      '1551107696-a4b0c5a0d9a2',
      '1608231387042-66d1773070a5',
      '1595950653106-6c9ebd61f102'
    ];
    
    const images = Array.from({ length: numImages }).map(() => 
      `https://images.unsplash.com/photo-${faker.helpers.arrayElement(imageBank)}?q=80&w=800&auto=format&fit=crop`
    );

    // If no images, leave array empty so UI can handle it gracefully
    
    return {
      id: faker.string.uuid(),
      name: `${faker.helpers.arrayElement(brands)} ${faker.helpers.arrayElement(models)}`,
      price: parseInt(faker.commerce.price({ min: 150000, max: 2500000, dec: 0 })),
      size: hasSize ? faker.helpers.arrayElement(['39', '40', '41', '42', '42.5', '43', '44']) : null,
      minus: hasMinus ? faker.helpers.arrayElement(['Reglue tipis', 'No Box (Batangan)', 'Lecet pemakaian 10%', 'Insole replacement']) : null,
      plus: hasPlus ? faker.helpers.arrayElement(['Fullset (Box + Tag)', 'Like New', 'Extra Laces', 'Sudah dilaundry wangi']) : null,
      images,
      isSoldOut: faker.datatype.boolean({ probability: 0.25 }),
      shopeeLink: hasShopee ? 'https://shopee.co.id' : null,
      whatsapp: hasCustomWa ? '6281234567890' : null
    };
  });
}
