import { faker } from '@faker-js/faker';

export interface Product {
  id: string;
  name: string;
  images: string[];
  size?: string;
  minus?: string;
  plus?: string;
  isSoldOut: boolean;
  shopeeLink?: string;
  whatsapp?: string; // Optional custom WA number
}

export function generateMockProducts(count: number = 10): Product[] {
  return Array.from({ length: count }).map(() => {
    // Generate 0 to 4 images
    const imageCount = faker.number.int({ min: 0, max: 4 });
    const images = Array.from({ length: imageCount }).map(() =>
      faker.image.urlLoremFlickr({ category: 'shoes', width: 600, height: 800 })
    );

    return {
      id: faker.string.uuid(),
      name: faker.commerce.productName(),
      images,
      size: faker.helpers.maybe(() => faker.helpers.arrayElement(['39', '40', '41', '42', '43', '44', '42.5', 'US 9']), { probability: 0.8 }),
      minus: faker.helpers.maybe(() => faker.lorem.words({ min: 2, max: 8 }), { probability: 0.3 }),
      plus: faker.helpers.maybe(() => faker.lorem.words({ min: 2, max: 5 }), { probability: 0.4 }),
      isSoldOut: faker.datatype.boolean({ probability: 0.2 }),
      shopeeLink: faker.helpers.maybe(() => 'https://shopee.co.id/opetcasuals', { probability: 0.7 }),
      whatsapp: faker.helpers.maybe(() => '6281234567890', { probability: 0.1 }),
    };
  });
}
