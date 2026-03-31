import Add from '../../components/Add';
import CustomizeProducts from '../../components/CustomizeProducts';
import Productimages from '../../components/Productimages';
import React from 'react'

 const SinglePage = () => {
  return (
    <div className="px-4 md:px-8 lg:px-16 xl:xl-32 2xl:px-64 relative flex flex-col lg:flex-row
    gap-16">
      {/*IMG*/}

      <div className="w-full lg:w-1/2 lg:sticky top-20 h-max ">
        <Productimages/>

      </div>



      {/*TEXT*/}

      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <h1 className="text-4xl font-medium">Product Name</h1>
        <p className="text-gray-500"> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do 
          eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco 
          laboris nisi ut aliquip ex ea commodo consequat. 
          Duis aute irure dolor in reprehenderit in voluptate velit esse 
          cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat 
          cupidatat non proident, 
          sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

          <div className="h-[2px] bg-gray-100"/> 

            <div className="flex items-center gap-4 ">
              <h3 className="text-xl text-gray-500 line-through">$59</h3>
              <h2 className="font-medium text-2xl">$49</h2>
            </div>

           <div className="h-[2px] bg-gray-100"/> 
              <CustomizeProducts/>
              <Add/>
           <div className="h-[2px] bg-gray-100"/> 
             <div className="text-sm ">
               <h4 className="font-medium mb-4">Title</h4>
               <p>Lorem ipsum dolor sit amet, 
                consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip 
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
                in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
                deserunt mollit anim id est laborum.
               </p>
             </div>

             <div className="text-sm ">
               <h4 className="font-medium mb-4">Title</h4>
               <p>Lorem ipsum dolor sit amet, 
                consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip 
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
                in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
                deserunt mollit anim id est laborum.
               </p>
             </div>

             <div className="text-sm ">
               <h4 className="font-medium mb-4">Title</h4>
               <p>Lorem ipsum dolor sit amet, 
                consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip 
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
                in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
                deserunt mollit anim id est laborum.
               </p>
             </div>
      </div>
    </div>
  )
}
export default SinglePage;
