import React, { useState } from 'react'
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

function CreatePage() {

  const [open, setOpen] = useState(false)
  const [isSuccessful, setIsSuccessful] = useState();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: ""
  })

  async function createProduct(){
    try{

      if(!product.name || !product.price || !product.image){
        setOpen(true);
        setIsSuccessful(false); 
        return {success:false, message:"Please fill in all fields"}
      }
      const res = await fetch("/api/products",{
        method: "POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(product)
      })
      if(!res.ok){
        setOpen(true);
        setIsSuccessful(false);     
      } else{
        setOpen(true);
        setIsSuccessful(true);
      }
    } catch(error){
      console.log(error)
      setOpen(true);
      setIsSuccessful(false); 
    }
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
    <div className='text-white mx-[4%] m-2 flex flex-col gap-8 h-full items-center'>
      <h1 className='text-white text-4xl'>Create New Product</h1>
      <div className='bg-cardBg p-4 w-[50%]'>
        <div className='flex flex-col gap-4'>
          <input placeholder='Product Name' required className='formInputs' name='id' onChange={handleNameChange} value={product.name}/>
          <input placeholder='Price' required className='formInputs' name='price' onChange={handlePriceChange} value={product.price}/>
          <input placeholder='Image URL' required className='formInputs' name='image' onChange={handleImageChange} value={product.image}/>
          <button className='bg-aquaBlue hover:bg-[#699dc7] p-[1%] rounded-md' onClick={createProduct}>Add Product</button>
        </div>
      </div>
      {
        open ? 
          isSuccessful ? 
            <Alert severity='success' onClose={()=>{setOpen(false)}}>Product succesfully created</Alert>
            :
            <Alert severity='error' onClose={()=>{setOpen(false)}}>Product failed to create</Alert>
          : 
          ""
      }
    </div>
  )
}

export default CreatePage
