import { Product } from '../store/productStore';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'mock-1',
    name: 'Nike Air Force 1 07 White',
    size: '42',
    isSoldOut: true,
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Original Box', 'Mulus 95%'],
    minus: ['Kotor pemakaian wajar'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-10T10:00:00Z'
  },
  {
    id: 'mock-2',
    name: 'Vans Old Skool Black White',
    size: '41',
    isSoldOut: false,
    images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['No Box', 'Warna masih pekat'],
    minus: ['Heel drag tipis'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-11T11:00:00Z'
  },
  {
    id: 'mock-3',
    name: 'Adidas Samba OG Cloud White',
    size: '43',
    isSoldOut: true,
    images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Original Box', 'Like New 99%'],
    minus: [],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-12T12:00:00Z'
  },
  {
    id: 'mock-4',
    name: 'New Balance 550 White Green',
    size: '40',
    isSoldOut: false,
    images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Replace Box', 'Kulit aman tidak crack'],
    minus: ['Lem bagian sole sedikit terbuka'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-13T13:00:00Z'
  },
  {
    id: 'mock-5',
    name: 'Converse Chuck 70s Parchment',
    size: '44',
    isSoldOut: true,
    images: ['https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Original Box', 'Insole masih empuk'],
    minus: ['Tali sepatu sedikit kotor'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-14T14:00:00Z'
  },
  {
    id: 'mock-6',
    name: 'Nike Dunk Low Panda',
    size: '42',
    isSoldOut: false,
    images: ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Original Box', 'Cond 90%'],
    minus: ['Crease di toebox'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-15T15:00:00Z'
  },
  {
    id: 'mock-7',
    name: 'Asics Gel-Kayano 14 Silver Cream',
    size: '41',
    isSoldOut: true,
    images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Replace Box'],
    minus: ['Mesh ada noda setitik'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-16T16:00:00Z'
  },
  {
    id: 'mock-8',
    name: 'Nike Air Jordan 1 Retro High Chicago',
    size: '43',
    isSoldOut: false,
    images: ['https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=600&auto=format&fit=crop'],
    isWishlisted: false,
    plus: ['Lengkap semua'],
    minus: ['Crease wajar'],
    shopeeLink: 'https://shopee.co.id/',
    createdAt: '2023-08-17T17:00:00Z'
  }
];
