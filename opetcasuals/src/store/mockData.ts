import { faker } from '@faker-js/faker';

export interface Product {
  id: string;
  name: string;
  images: string[];
  isWishlisted: boolean;
  isSoldOut: boolean;
  size?: string;
  plus?: string[];
  minus?: string[];
  shopeeLink?: string;
  whatsapp?: string; // Optional custom WA number
  isBroken?: boolean;
}

const SHOE_IMAGES = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff", // Lanskap
  "https://images.unsplash.com/photo-1508296695146-257a814050b4", // Lanskap
  "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2", // Potret (Sangat tinggi)
  "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb", // Lanskap
  "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111", // Lanskap
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a", // Lanskap
  "https://images.unsplash.com/photo-1579338559194-a162d19bf842", // Hampir kotak
  "https://images.unsplash.com/photo-1460353581641-37baddab0fa2", // Lanskap
  "https://images.unsplash.com/photo-1560769629-975ec94e6a86", // Lanskap
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5", // Potret
];

const PLUS_OPTIONS = ['Original Box', 'Extra Laces', 'Receipt', 'Cleaned', 'No Yellowing', 'Good Condition', 'Rare Item', 'Limited Edition', 'VNDS', 'Authentic'];

export function generateMockProducts(count: number = 10): Product[] {
  faker.seed(123);
  return Array.from({ length: count }).map((_, index) => {
    const imageCount = faker.number.int({ min: 1, max: 3 });
    // Mengambil foto sepatu asli, lalu menambahkan parameter resolusi acak untuk menguji CSS
    const images = faker.helpers.arrayElements(SHOE_IMAGES, imageCount).map(url => {
       const randomWidth = faker.number.int({ min: 600, max: 1000 });
       const randomHeight = faker.number.int({ min: 400, max: 1200 }); // Aspek rasio berantakan
       return `${url}?w=${randomWidth}&h=${randomHeight}&fit=crop&q=80`;
    });

    const isSoldOut = index === 2 || index === 7 ? true : faker.datatype.boolean({ probability: 0.1 });
    
    // Determine random variations
    const hasSize = faker.datatype.boolean({ probability: 0.8 });
    const hasPlus = faker.datatype.boolean({ probability: 0.7 });
    const hasMinus = faker.datatype.boolean({ probability: 0.5 });

    return {
      id: faker.string.uuid(),
      name: faker.commerce.productName() + ' ' + faker.commerce.productAdjective(),
      images,
      isWishlisted: false, // Handled by global state now
      isSoldOut,
      size: hasSize ? faker.number.int({ min: 36, max: 45 }).toString() : undefined,
      plus: hasPlus ? faker.helpers.arrayElements(PLUS_OPTIONS, faker.number.int({ min: 3, max: 8 })) : undefined,
      minus: hasMinus ? faker.helpers.arrayElements(['No Box', 'Replacement Box', 'Need Wash', 'Yellowing', 'Slight Heel Drag', 'Insole Replacement', 'Reglue', 'Scratches'], faker.number.int({ min: 2, max: 5 })) : undefined,
      shopeeLink: faker.datatype.boolean({ probability: 0.7 }) ? 'https://shopee.co.id' : undefined,
      whatsapp: '6281234567890',
    };
  });
}
