import React from 'react'
import { FaRocket } from "react-icons/fa";
import ProductContainer from './Components/ProductContainer';

function HomePage() {

  return (
    <div className='text-white mx-[4%] m-2 flex flex-col h-full'>
      <h1 
        className='text-aquaBlue text-2xl font-medium flex items-center gap-1 m-auto my-2'
      >
        Current Products<FaRocket />
      </h1>
      <div className='h-full'>
        <ProductContainer/>
      </div>
    </div>
  )
}

export default HomePage
