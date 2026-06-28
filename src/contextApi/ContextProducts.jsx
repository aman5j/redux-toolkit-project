import React from "react";
import { useContext } from "react";
import { storeContext } from "./MainContext";
import ContextProductCart from "./ContextProductCart";

export default function ContextProducts() {
  const { products, loading, error } = useContext(storeContext);
//   console.log(`context-products`,products);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (<>
         {/* <div>Context Products</div> */}
                 
         <div className="products-container">
 
             {
             products.map((product)=>(
                 
                 <ContextProductCart
                 key={product.id}
                 product={product}
                 />
 
             ))
             }
 
         </div>
 
     </>)
}
