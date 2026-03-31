"use client"

import { CircleUser, Bell, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import CartModel from './CartModel';
import { useAuth } from '../context/authContext';
import { useCart } from '../context/cartContext';

const Navicons = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { isLoggedIn, user, logout } = useAuth();
  const { totalCount } = useCart();
  const router = useRouter();

  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    setIsProfileOpen((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    router.push('/');
  };

  return (
    <div className='flex items-center gap-4 xl:gap-6 relative'>
      <CircleUser
        width={22}
        height={22}
        className="cursor-pointer"
        onClick={handleProfile}
      />

      {isProfileOpen && isLoggedIn && (
        <div className="absolute p-4 rounded-md top-12 left-0 text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white z-20 min-w-[140px]">
          <p className="font-medium text-gray-700 mb-2">{user?.name}</p>
          <Link href="/profile" className="block py-1 hover:text-red-500">Profil</Link>
          <div className="h-[1px] bg-gray-100 my-2" />
          <button onClick={handleLogout} className="text-red-400 hover:text-red-600 cursor-pointer">
            Déconnexion
          </button>
        </div>
      )}

      <Bell width={22} height={22} className="cursor-pointer" />

      <div className='relative cursor-pointer' onClick={() => setIsCartOpen((prev) => !prev)}>
        <ShoppingCart width={22} height={22} />
        {totalCount > 0 && (
          <div className='absolute -top-4 -right-4 w-6 h-6 bg-[#F35C7A] rounded-full text-white text-sm flex items-center justify-center'>
            {totalCount}
          </div>
        )}
      </div>

      {isCartOpen && <CartModel />}
    </div>
  )
}

export default Navicons;
