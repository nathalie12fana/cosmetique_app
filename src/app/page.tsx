import CategoryList from "../components/CategoryList";
import ProductListClient from "../components/ProductListClient ";
import Slider from "../components/Slider";
import { Suspense } from "react";

const HomePage = () => {
  return (
    <div>
      <Slider />

      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Produits en Vedette</h1>
          <a href="/list" className="text-red-500 hover:text-red-600 font-medium">Voir tout →</a>
        </div>
        <Suspense fallback={"Chargement..."}>
          <ProductListClient limit={4} categoryId={process.env.FEATURES_PRODUCTS_CATEGORY_ID} />
        </Suspense>
      </div>

      <div className="mt-24 bg-gray-50 py-16">
        <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Explorez nos Catégories</h1>
        </div>
        <CategoryList />
      </div>

      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 mb-24">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Nouveaux Produits</h1>
          <a href="/list?cat=new" className="text-red-500 hover:text-red-600 font-medium">Voir tout →</a>
        </div>
        <Suspense fallback={"Chargement..."}>
          <ProductListClient limit={4} />
        </Suspense>
      </div>

      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-16 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 mb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Offres Spéciales de la Semaine</h2>
          <p className= "text-xl mb-8">{"Jusqu'à 50% de réduction sur une sélection de produits"}</p>
          <a href="/list?cat=sale" 
          className="inline-block
          bg-white text-red-500 px-8 py-3 
          rounded-md font-semibold hover:bg-gray-100 
          transition-colors" >
            Découvrir les Offres
          </a>
        </div>
      </div>
    </div>

  
  );
};

export default HomePage;
