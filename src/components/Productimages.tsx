"use client"
import Image from 'next/image';
import React, { useState } from 'react'


const images=[{
    id:1,
    src:"/shopping1.jpg"

},

{
    id:2,
    src:"/img1.png"

},
{
    id:3,
    src:"/img16.png"

},
{
    id:4,
    src:"/shopping3.jpg"

},

];

 const Productimages = () => {
    const [index,setIndex] = useState(0)
  return (
    <div className="">
        <div className="h-[500px] relative">
            <Image 
            src={images[index].src} 
            alt="" 
            sizes="50vw" 
            fill  
            className="object-cover rounded-md"/>
        </div>
        <div className="flex justify-between gap-4 mt-8"> 
            {images.map((img,i)=>(
            <div 
            className="w-1/4 h-32 relative gap-4 mt-8 cursor-pointer"
             key={img.id}
             onClick={()=>setIndex(i)}
             >
            <Image 
            src={img.src}
            alt="" 
            sizes="30vw" 
            fill  
            className="object-cover rounded-md"/>
            </div> 


            ))}
               
        </div>
    </div>
  )
}
export default Productimages;