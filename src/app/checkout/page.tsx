"use client"

import { useCart } from '../../context/cartContext';
import { useAuth } from '../../context/authContext';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();
  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) router.push('/login?redirect=/checkout');
  }, [isLoggedIn, router]);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simuler un délai de traitement
    await new Promise(res => setTimeout(res, 1500));
    clearCart();
    setLoading(false);
    setOrdered(true);
  };

  if (!isLoggedIn) return null;

  if (ordered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center bg-white rounded-2xl shadow-md p-10 max-w-md w-full">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Commande confirmée !</h1>
          <p className="text-gray-500 text-sm mb-6">
            Merci <span className="font-medium text-gray-700">{user?.name}</span>, votre commande a été passée avec succès.
            Vous recevrez une confirmation par email.
          </p>
          <button
            onClick={() => router.push('/')}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-8 rounded-lg transition-colors"
          >
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center bg-white rounded-2xl shadow-md p-10 max-w-md w-full">
          <div className="text-5xl mb-4">🛒</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Votre panier est vide</h1>
          <p className="text-gray-500 text-sm mb-6">Ajoutez des produits avant de commander.</p>
          <button
            onClick={() => router.push('/')}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-8 rounded-lg transition-colors"
          >
            Voir les produits
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Finaliser la commande</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulaire de livraison */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Informations de livraison</h2>
            <form onSubmit={handleOrder} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input
                  type="text"
                  required
                  defaultValue={user?.name}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  defaultValue={user?.email}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <input
                  type="tel"
                  required
                  placeholder="+237 6XX XXX XXX"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Adresse de livraison</label>
                <textarea
                  required
                  placeholder="Quartier, ville..."
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mode de paiement</label>
                <select
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value="">Choisir...</option>
                  <option value="momo">MTN Mobile Money</option>
                  <option value="orange">Orange Money</option>
                  <option value="livraison">Paiement à la livraison</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-60 mt-2"
              >
                {loading ? 'Traitement en cours...' : `Confirmer la commande`}
              </button>
            </form>
          </div>

          {/* Récapitulatif */}
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
            <h2 className="text-lg font-semibold mb-4">Récapitulatif</h2>
            <div className="flex flex-col gap-4 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-700">{item.name}</span>
                    <span className="text-gray-400">× {item.quantity}</span>
                  </div>
                  <span className="font-medium">
                    {new Intl.NumberFormat('fr-FR').format(item.price * item.quantity)} XAF
                  </span>
                </div>
              ))}
            </div>
            <div className="h-[1px] bg-gray-100 mb-4" />
            <div className="flex justify-between items-center font-bold text-lg">
              <span>Total</span>
              <span className="text-red-500">{new Intl.NumberFormat('fr-FR').format(totalPrice)} XAF</span>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Livraison et taxes calculées selon votre zone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
