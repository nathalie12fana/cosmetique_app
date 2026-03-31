import Filter from '../../components/Filter';
import ProductList from '../../components/ProductListServer ';
import Image from 'next/image';
import { Suspense } from 'react';
import React from 'react'

const ListPage = async ({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) => {
  const resolvedParams = await searchParams;
  console.log(resolvedParams);
  return (
    <div className='px-4 md:px-8 lg:px-12 xl:32 2xl:px-64 relative'>
      {/*CAMPAIGN*/}
      <div className='hidden bg-pink-50 px-4 sm:flex justify-between h-64'>
        <div className='w-2/3 flex flex-col justify-center items-center gap-8'>
          <h1 className='text-4xl font-semibold leading-[48px] text-gray-700'>Grap up to 50% off
            <br /> on Selected Products</h1>
          <button className='rounded-3xl bg-red-400 text-white w-max py-3 px-5 text-sm'>Buy Now</button>
        </div>
        <div className='relative w-1/3'>
          <Image src="/woman.png" alt="" fill className='object-contain' />
        </div>
      </div>
      {/*FILTER*/}
      <Filter />
      {/*PRODUCTS*/}
      <h1 className="mt-12 text-xl font-semibold">Shoes For You!</h1>
      <Suspense fallback={"Chargement..."}>
        <ProductList />
      </Suspense>
    </div>
  )
}
export default ListPage;
