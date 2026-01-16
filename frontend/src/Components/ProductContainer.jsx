import { useEffect } from 'react'
import ProductCard from './ProductCard';
import { useStore } from "../zustandStore.js"

function ProductContainer() {

  const fetchProducts = useStore((state) => state.fetchProducts)
  const products = useStore((state) => state.products)
  const isLoading = useStore((state) => state.isLoading)

  useEffect(()=>{
    fetchProducts();
  }, [])

  if(isLoading){
    return <div>Loading products...</div>
  }
  if(products.length > 0){
    return (
      <div className="grid justify-items-center xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-6">
        {
          products.map((product) => (
            <ProductCard
              key={product._id}
              _id={product._id}
              image={product.image} 
              name={product.name} 
              price={product.price}
            />
          ))
        }
      </div>
    )
  } else{
    return (
      <div>No products!</div>
    )
  }

}

export default ProductContainer
