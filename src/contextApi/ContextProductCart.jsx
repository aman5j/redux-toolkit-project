import React from 'react'
import "./ContextProductCart.css"
import { ShoppingCart, Star } from "lucide-react";
import { useContext } from 'react';
import { storeContext } from './MainContext';


export default function ContextProductCart({product}) {

    const { addToCart } = useContext(storeContext)
    // console.log(addToCart)

   return (<>
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-box">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
      </div>


      {/* Product Details */}
      <div className="product-details">


        <p className="product-category">
          {product.category}
        </p>


        <h2 className="product-title">
          {product.title}
        </h2>



        {/* Rating */}
        <div className="rating-box">

          <div className="rating">
            <Star size={15} fill="white"/>
            <span>
              {product.rating}
            </span>
          </div>


          <span className="reviews">
            ({product.stock} stock)
          </span>

        </div>



        {/* Price Button */}
        <div className="product-footer">


          <p className="price">
            ${product.price}
          </p>


          {/* {alreadyExistedProduct ? 
            <button className="cart-btn" style={{background: "red"}} onClick={removeincartfunction}>
            <ShoppingCart size={18}/>
              Remove
            </button>
          :
            <button className="cart-btn"  onClick={addincartfunction}>
            <ShoppingCart size={18}/>
              Add
            </button>
          } */}

          <button className="cart-btn"  onClick={()=>addToCart(product)}>
            <ShoppingCart size={18}/>
              Add
            </button>
          


        </div>


      </div>

    </div>
    </>
  );
}
