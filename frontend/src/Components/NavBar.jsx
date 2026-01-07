import React from 'react'
import { CiSquarePlus } from "react-icons/ci";
import { Link } from 'react-router';
import { LuSun } from "react-icons/lu";
import { FaShoppingCart } from "react-icons/fa";

function Navbar() {
  return (
    <div className='flex justify-between items-center md:mx-[10%] mx-[4%] p-3'>
        <Link to="/" className='text-aquaBlue text-2xl font-bold flex items-center gap-1'>PRODUCT STORE<FaShoppingCart /></Link>
      <div className='flex gap-2'>

        <Link to="/create" className='navbarIcon'>
          <CiSquarePlus/>
        </Link>
        <div className='navbarIcon'>
          <button><LuSun/></button>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar
