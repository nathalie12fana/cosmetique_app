
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPinterest } from "react-icons/fa";

 const Footer = () => {
  return (
    <div className='py-24 md:px-8 lg:px-16 xl:px-32 2xl:px-64 bg-gray-100 text-sm mt-24'>
      {/* TOP*/}
      <div className="flex flex-col md:flex-row justify-between gap-24">
         {/* LEFT*/}
         <div className="w-full md:w-1/2  flex flex-col gap-8">
            <Link href="/">
            <div className="text-2xl  tracking-wide">LAMA</div>
            </Link>
            <p>3252 winding Way, Central Plaza, Willowbrook,CA 90210,United 
              States</p>
              <span className='font-semibold'>hello@lama.dev</span>
              <span className='font-semibold'>+237 657 577 035</span>
              <div className="flex gap-6">

                 <a href="#" aria-label="Facebook" className="hover:text-yellow-500 transition-transform hover:scale-110">
                <FaFacebookF size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-yellow-500 transition-transform hover:scale-110">
                <FaTwitter size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-yellow-500 transition-transform hover:scale-110">
                <FaInstagram size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-yellow-500 transition-transform hover:scale-110">
                <FaYoutube  size={20}/>  
              </a>
               <a href="#" aria-label="Instagram" className="hover:text-yellow-500 transition-transform hover:scale-110">
                <FaPinterest  size={20}/>  
              </a>
              </div>
         </div>
          {/* Center*/} 
          <div className="hidden lg:flex justify-between  w-1/2">
          
            <div className='flex flex-col justify-between'>
              <h1 className='font-medium text-lg'>COMPANY</h1>
              <div className="flex flex-col gap-6">
                <Link href="">About Us</Link>
                <Link href="">Careers</Link>
                <Link href="">Affiliates</Link>
                <Link href="">Blog</Link>
                <Link href="">Contact Us</Link>
              </div>
            </div>
              <div className='flex flex-col justify-between'>
              <h1 className='font-medium text-lg'>SHOP</h1>
              <div className="flex flex-col gap-6">
                <Link href="">New Arivals</Link>
                <Link href="">Acessories</Link>
                <Link href="">Men</Link>
                <Link href="">Woman</Link>
                <Link href="">All products</Link>
              </div>
            </div>

             <div className='flex flex-col justify-between'>
              <h1 className='font-medium text-lg'>HELP</h1>
              <div className="flex flex-col gap-6">
                <Link href="">Customer Service</Link>
                <Link href="">My Account</Link>
                <Link href="">Find a Store</Link>
                <Link href="">Legal & Privacy</Link>
                <Link href="">Gift Card</Link>
              </div>
            </div>
          
          </div>
          {/*RIGHT*/ }
          <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col gap-8">
          <h1 className='font-medium text-lg'>SUBSCRIBE</h1>
          <p className=''>Be the first to get the lastest news about trends,promotions,and much more!</p>
          <div className="flex">
            <input type="text" 
            placeholder="Email address" 
            className="p-4 w-3/3"
            />
            <button className='w-1/2 bg-red-400 text-white'>JOIN</button>
            </div>
            <span className="font-semibold">Secure Payments</span>
            <div className='flex justify-between gap-4'>
              <Image src="/discover.png" alt="" width={40} height={20}/>
              <Image src="/skrill.png" alt="" width={40} height={20}/>
               <Image src="/paypal.png" alt="" width={40} height={20}/>
               <Image src="/masterCard.png" alt="" width={40} height={20}/>
               <Image src="/visa.png" alt="" width={40} height={20}/>
            </div>
      
          </div>
      </div>
      {/* BOTTOM*/}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-16">
        <div className="">@ 2024 lama shop</div>
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="">
            <span className='text-gray-500 mr-4'>Language</span>
            <span className='font-medium'>United States & English</span>
          </div>
           <div className="">
            <span className='text-gray-500 mr-4'>Currency</span>
            <span className='font-medium'>$ USD</span>
          </div>
        
        </div>
      </div>
    </div>
  )
}
export default Footer;
