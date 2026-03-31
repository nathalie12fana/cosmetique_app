"use client"

import { useAuth } from '../context/authContext';
import { useCart } from '../context/cartContext';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react'

interface Product {
  _id?: string;
  name?: string;
  slug?: string;
  priceData?: { price?: number };
  description?: string;
  media?: {
    mainMedia?: { image?: { url?: string } };
    items?: Array<{ image?: { url?: string } }>;
  };
}

const formatPrice = (price?: number) => {
  if (!price) return '0 XAF';
  return new Intl.NumberFormat('fr-FR').format(price) + ' XAF';
};

const ProductListClient = ({ products = [] }: { products?: Product[] }) => {
  const { addItem } = useCart();
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    addItem({
      id: product._id || '',
      name: product.name || '',
      price: product.priceData?.price || 0,
      image: product.media?.mainMedia?.image?.url || '/img2.png',
      slug: product.slug || '',
    });
  };

  if (products.length === 0) {
    return (
      <div className="mt-12 text-center text-gray-400 py-16">
        Aucun produit disponible pour le moment.
      </div>
    );
  }

  return (
    <div className="mt-12 flex flex-wrap gap-x-4 gap-y-10 justify-start">
      {products.map((product) => (
        <Link
          href={`/${product.slug}`}
          className="w-full flex flex-col gap-4 sm:w-[40%] lg:w-[22%]"
          key={product._id}
        >
          <div className="relative w-full h-80">
            <Image
              src={product.media?.mainMedia?.image?.url || "/img3.png"}
              alt={product.name || ""}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
            />
            <Image
              src={product.media?.items?.[1]?.image?.url || product.media?.mainMedia?.image?.url || "/img5.png"}
              alt={product.name || ""}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md"
            />
          </div>
          <div className="flex justify-between"> 
            <span className="font-medium">{product.name}</span>
            <span className="font-semibold text-red-500">{formatPrice(product.priceData?.price)}</span>
          </div>
          <div className="text-sm text-gray-500" dangerouslySetInnerHTML={{ __html: product.description || "" }} />
          <button
            onClick={(e) => handleAddToCart(e, product)}
            className="rounded-2xl ring-1 w-max ring-red-400 text-red-400 py-2 px-4 text-xs hover:bg-red-400 hover:text-white transition-colors"
          >
            Ajouter au panier
          </button>
        </Link>
      ))}
    </div>
  );
};

export default ProductListClient;
