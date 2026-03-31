"use client"
import Image from 'next/image'
import React from 'react'
import { useCart } from '../context/cartContext'
import { useAuth } from '../context/authContext'
import { useRouter } from 'next/navigation'

const CartModel = () => {
  const { items, removeItem, totalPrice, totalCount } = useCart();
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  const handleCheckout = () => {
    if (!isLoggedIn) {
      router.push('/login?redirect=/checkout');
    } else {
      router.push('/checkout');
    }
  };

  return (
    <div className='w-max absolute p-4 shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-6 z-20 min-w-[300px]'>
      {items.length === 0 ? (
        <div className='text-gray-500 text-sm py-4 text-center'>Votre panier est vide</div>
      ) : (
        <>
          <h2 className="text-xl font-semibold">Panier ({totalCount})</h2>
          <div className="flex flex-col gap-4 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className='flex gap-4'>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={62}
                  height={96}
                  className='object-cover rounded-md'
                />
                <div className="flex flex-col justify-between w-full">
                  <div className="flex items-center justify-between gap-8">
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <div className="p-1 bg-gray-50 rounded-sm text-sm">${item.price}</div>
                  </div>
                  <div className='flex justify-between text-sm mt-2'>
                    <span className='text-gray-500'>Qté: {item.quantity}</span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className='text-red-400 hover:text-red-600'
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className='flex items-center justify-between font-semibold'>
              <span>Sous-total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-gray-500 text-sm mt-2 mb-4">
              Livraison et taxes calculées au moment du paiement.
            </p>
            <div className="flex justify-between text-sm gap-2">
              <button
                onClick={() => router.push('/cart')}
                className="rounded-md py-3 px-4 ring-1 ring-gray-300 hover:bg-gray-50 flex-1"
              >
                Voir panier
              </button>
              <button
                onClick={handleCheckout}
                className="rounded-md py-3 px-4 bg-black text-white hover:bg-gray-800 flex-1"
              >
                Commander
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
export default CartModel;
