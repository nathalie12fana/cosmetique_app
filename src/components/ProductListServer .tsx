import ProductListClient from './ProductListClient ';

export const localProducts = [
  {
    _id: '1',
    name: 'Montre Portable',
    slug: 'montre-portable',
    priceData: { price: 30000000 },
    description: 'Montre connectée élégante et moderne.',
    category: 'montres',
    media: {
      mainMedia: { image: { url: '/montre.jpg' } },
      items: [{ image: { url: '/montre.jpg' } }],
    },
  },
  {
    _id: '2',
    name: 'iPhone XR 16Go',
    slug: 'iphone-xr-16go',
    priceData: { price: 150000000 },
    description: 'iPhone XR 16Go en excellent état.',
    category: 'telephones',
    media: {
      mainMedia: { image: { url: '/iphone-xr.jpg' } },
      items: [{ image: { url: '/iphone-xr.jpg' } }],
    },
  },
  {
    _id: '3',
    name: 'sac',
    slug: 'sac',
    priceData: { price: 35000 },
    description: 'sac en excellent état.',
    category: 'sac',
    media: {
      mainMedia: { image: { url: '/sac.png' } },
      items: [{ image: { url: '/sac.png' } }],
    },
  },
  {
    _id: '4',
    name: 'nape',
    slug: 'nape',
    priceData: { price: 2000 },
    description: 'nape en excellent état.',
    category: 'nape',
    media: {
      mainMedia: { image: { url: '/nape.png' } },
      items: [{ image: { url: '/nape.png' } }],
    },
  },
];

interface ProductListServerProps {
  categoryId?: string;
  limit?: number;
}

const ProductListServer = ({ limit }: ProductListServerProps) => {
  const products = limit ? localProducts.slice(0, limit) : localProducts;
  return <ProductListClient products={products} />;
};

export default ProductListServer;
