import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

const categories = [
  {
    id: 1,
    name: 'Montres',
    image: '/montre.jpg',
    slug: 'montres',
  },
  {
    id: 2,
    name: 'Téléphones',
    image: '/iphone-xr.jpg',
    slug: 'telephones',
  },
   {
    id: 3,
    name: 'sac',
    image: '/sac.png',
    slug: 'sac',
  },
  {
    id: 4,
    name: 'nape',
    image: '/nape.png',
    slug: 'nape',
  },

];

const CategoryList = () => {
  return (
    <div className='px-4 overflow-x-scroll scrollbar-hide'>
      <div className="flex gap-4 md:gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/list?cat=${cat.slug}`}
            className="flex-shrink-0 w-40 sm:w-56 lg:w-64"
          >
            <div className="relative bg-slate-100 w-full h-52 sm:h-72 lg:h-96">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="20vw"
                className="object-cover rounded-md"
              />
            </div>
            <h1 className="mt-4 font-light text-lg tracking-wide text-center">
              {cat.name}
            </h1>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CategoryList;
