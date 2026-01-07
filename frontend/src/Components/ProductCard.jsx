import React, { useState } from 'react'
import { FaEdit, FaTrashAlt } from "react-icons/fa";

function ProductCard({_id, image, name, price}) {

  const [open, setOpen] = useState(false)
  const [isSuccessful, setIsSuccessful] = useState();

  async function handleUpdateProduct(){
    console.log("update")
  }
  async function handleDeleteProduct(){
    console.log("delete")
    try {
      const res = fetch(`/api/products/${_id}`,{
        method:"DELETE"
      })
      if(!res.ok){
        setOpen(true);
        setIsSuccessful(false); 
      }
      setOpen(true);
      setIsSuccessful(true); 
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='flex flex-col justify-between bg-cardBg rounded-xl w-[95%]'>
      <div className='h-60'><img src={image} className='h-full w-full object-cover'/></div>
      <div className='flex flex-col p-4 rounded-b-xl'>
        <div>
          <h3 className='text-xl font-medium'>{name}</h3>
          <p className='my-2'>${price}</p>
        </div>
        <div className='flex gap-2'>
          <div className='productCardIcon bg-iconBlue hover:cursor-pointer' onClick={handleUpdateProduct}>
            <FaEdit/>
          </div>
          <div className='productCardIcon bg-iconRed hover:cursor-pointer' onClick={handleDeleteProduct}>
            <FaTrashAlt/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard 
