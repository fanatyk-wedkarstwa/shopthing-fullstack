import { useState } from 'react'
import { useStore } from '../zustandStore.js';

function CreateForm() {

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: ""
  })

  const createProduct = useStore((state) => state.createProduct)

  function handleCreateProduct(){
    createProduct(product)
  }
  
  function handleNameChange(event){
    setProduct({
      ...product,
      name: event.target.value
    })
  }
  function handlePriceChange(event){
    setProduct({
      ...product,
      price: event.target.value
    })
  }
  function handleImageChange(event){
    setProduct({
      ...product, 
      image: event.target.value
    })
  }

  return (
    <div className='dark:bg-cardBg bg-cardBgLight p-4 w-full rounded-xl'>
      <div className='flex flex-col gap-4'>
        <input placeholder='Product Name' required className='border dark:border-[#444] dark:text-[#777]  border-[#949494] text-[#1d1d1d] rounded-md p-[1%] focus:outline-0' name='id' onChange={handleNameChange} value={product.name}/>
        <input placeholder='Product Price' required className='border dark:border-[#444] dark:text-[#777]  border-[#949494] text-[#1d1d1d] rounded-md p-[1%] focus:outline-0' name='price' onChange={handlePriceChange} value={product.price}/>
        <input placeholder='Image URL' required className='border dark:border-[#444] dark:text-[#777] border-[#949494] text-[#1d1d1d] rounded-md p-[1%] focus:outline-0' name='image' onChange={handleImageChange} value={product.image}/>
        <button className='bg-aquaBlue hover:bg-aquaBlue/70 p-[1%] rounded-md' onClick={handleCreateProduct}>Add Product</button>
       </div>
    </div>
  )
}

export default CreateForm