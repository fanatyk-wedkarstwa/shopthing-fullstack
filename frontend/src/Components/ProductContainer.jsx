import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard';

function ProductContainer() {

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchProducts(){
    try {
      setIsLoading(true);
      const res = await fetch("/api/products");

      if(!res.ok){
        throw new Error(`HTTP error! status ${res.status}`)
      }

      const json = await res.json();
      const data = json.data;
      setProducts(data);
    } catch (error) {
      console.error(error)
    } finally{
      setIsLoading(false);
    }
  }
  
  useEffect(()=>{
    fetchProducts();
  }, [])

  return (
    <div className="grid justify-items-center xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-6">
      {isLoading ? (
        <div>Loading products...</div>
      ) : (
        products.map((product) => (
          <ProductCard
            _id={product._id}
            image={product.image} 
            name={product.name} 
            price={product.price}
          />
        ))
      )}
    </div>
  );
}

export default ProductContainer
