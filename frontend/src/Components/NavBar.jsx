import React from 'react'
import { CiSquarePlus } from "react-icons/ci";
import { Link } from 'react-router';
import { LuSun } from "react-icons/lu";
import { FaShoppingCart } from "react-icons/fa";
import { useStore } from '../zustandStore.js';

function Navbar() {

  const theme = useStore((state) => state.theme)
  const setTheme = useStore((state) => state.setTheme) // <- get setter from store

  function handleChangeTheme(){
    if(theme === "dark"){
      setTheme("")
    } else{
      setTheme("dark")
    }
  }

  return (
    <div className='flex justify-between items-center md:mx-[10%] mx-[4%] p-3'>
        <Link to="/" className='text-aquaBlue text-2xl font-bold flex items-center gap-1'>PRODUCT STORE<FaShoppingCart /></Link>
      <div className='flex gap-2'>
        <Link to="/create" className='navbarIcon dark:bg-zinc-700 dark:text-white bg-zinc-200'>
          <CiSquarePlus/>
        </Link>
        <div className='navbarIcon dark:bg-zinc-700 dark:text-white bg-zinc-200 hover:cursor-pointer' onClick={handleChangeTheme}>
          <LuSun/>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar
