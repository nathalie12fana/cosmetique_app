"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const slides = [
  {     
    id: 1,
    title: "Summer Sale Collections",
    description: "Découvrez nos offres exceptionnelles : jusqu'à -50% sur une sélection d’articles !",
    img: "/model1.png",
    url: "/shop",
    bg: "bg-gradient-to-r from-yellow-50 to-pink-50",
  },

  {     
    id: 2,
    title: "Nouvelles Arrivées",
    description: "Soyez les premiers à découvrir nos nouveautés tendance pour cette saison.",
    img: "/model2.png",
    url: "/new",
    bg: "bg-gradient-to-r from-blue-50 to-indigo-50",
  },

  {     
    id: 3,
    title: "Collection Hommes",
    description: "Style, confort et qualité — trouvez les meilleurs articles pour homme.",
    img: "/model3.png",
    url: "/men",
    bg: "bg-gradient-to-r from-gray-100 to-gray-50",
  },
  
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  //  useEffect(()=>{
  //   const interval = setInterval(()=>{
  //    setCurrent(prev=>(prev===slides.length-1 ? 0 : prev + 1))

  //   },3000);
  //    return () => clearInterval(interval);

  //  },[])

  return (
    <div className="h-[calc(100vh-80px)] overflow-hidden relative">
      
      {/* SLIDES */}
      <div
        className="w-max h-full flex transition-all ease-in-out duration-1000"
        style={{ transform: `translateX(-${current * 100}vw)` }}
      >
        {slides.map(slide => (
          <div
            className={`${slide.bg} w-screen h-full flex flex-col gap-16 xl:flex-row`}
            key={slide.id}
          >

            {/* TEXT */}
            <div className="h-1/2 xl:w-1/2 xl:h-full flex flex-col items-center justify-center gap-8 2xl:gap-12 text-center">
              <h2 className="text-xl lg:text-3xl 2xl:text-5xl">{slide.description}</h2>
              <h1 className="text-5xl lg:text-6xl 2xl:text-8xl font-semibold">{slide.title}</h1>

              <Link href={slide.url}>
                <button className="rounded-md bg-black text-white py-3 px-4">
                  SHOP NOW
                </button>
              </Link>
            </div>

            {/* IMAGE */}
            <div className="h-1/2 xl:w-1/2 xl:h-full relative">
              <Image
                src={slide.img}
                alt=""
                fill
                sizes="100%"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* DOTS NAVIGATION */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex gap-4">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ring-1 ring-gray-600 cursor-pointer flex items-center justify-center transition-all
              ${current === index ? "scale-150" : ""}
            `}
          >
            {current === index && (
              <div className="w-[6px] h-[6px] bg-gray-600 rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Slider;
