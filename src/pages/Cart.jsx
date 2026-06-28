// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Trash2, Plus, Minus } from "lucide-react";
// import {
//   removeFromCart,
//   increaseQty,
//   decreaseQty
// } from "../redux/cartSlice";

// import "./Cart.css";


// export default function Cart() {


// const dispatch = useDispatch();


// const cartItems = useSelector(
//     (store)=>store.cartStore.cart || []
// );



// const totalPrice = cartItems.reduce(
//     (total,item)=> total + item.price * item.qty,
//     0
// );



// return (

// <div className="cart-container">


// <h1 className="cart-title">
//     Shopping Cart
// </h1>



// {
// cartItems.length === 0 ?

// (
// <h2 className="empty-cart">
//     Your cart is empty
// </h2>
// )


// :

// (

// <div className="cart-wrapper">


// <div className="cart-items">


// {
// cartItems.map((item)=>(


// <div className="cart-card" key={item.id}>


// <img
// src={item.image}
// alt={item.title}
// className="cart-image"
// />



// <div className="cart-info">

// <h3>
// {item.title}
// </h3>


// <p className="cart-price">
// ${item.price}
// </p>



// <div className="quantity">


// <button
// onClick={()=>dispatch(decreaseQty(item.id))}
// >
// <Minus size={18}/>
// </button>



// <span>
// {item.qty}
// </span>



// <button
// onClick={()=>dispatch(increaseQty(item.id))}
// >
// <Plus size={18}/>
// </button>


// </div>


// </div>




// <button
// className="delete-btn"
// onClick={()=>dispatch(removeFromCart(item.id))}
// >

// <Trash2 size={22}/>

// </button>



// </div>


// ))
// }


// </div>





// {/* Summary */}

// <div className="cart-summary">


// <h2>
// Order Summary
// </h2>


// <div className="summary-row">

// <span>
// Total Items
// </span>

// <span>
// {cartItems.length}
// </span>

// </div>



// <div className="summary-row">

// <span>
// Total Price
// </span>

// <span>
// ${totalPrice.toFixed(2)}
// </span>

// </div>



// <button className="checkout-btn">
// Checkout
// </button>



// </div>



// </div>

// )

// }



// </div>

// )

// }


import React from 'react'
import { Trash2, Plus, Minus } from "lucide-react";

import "./Cart.css"
import { useSelector, useDispatch } from 'react-redux'
import { RemoveInCart, increaseQty, decreaseQty } from '../redux/cartSlice';
import CartItemComponent from '../components/CartItemComponent';

export default function Cart() {

    const dispatch = useDispatch()
    const cartItems = useSelector((store) => {
        return store?.cartStore?.cart;
    })

    const totalPrice = cartItems.reduce(
        (total, item) => total + (item.price * item.qty)
        ,0)
    
        const totalProductCount = cartItems.reduce(
            (total, item) => {
                return total + item.qty
            },0)
    

  return (
  <div className="cart-container">

    <h1 className="cart-title">
      Shopping Cart
    </h1>


    {cartItems.length === 0 ? (

      <h2 className="empty-cart">
        Your cart is empty
      </h2>

    ) : (

      <div className="cart-wrapper">


        <div className="cart-items">

          {cartItems.map((item)=>(

            // <div className="cart-card" key={item.id}>


            //   <img
            //     src={item.image}
            //     alt={item.title}
            //     className="cart-image"
            //   />


            //   <div className="cart-info">

            //     <h3>
            //       {item.title}
            //     </h3>


            //     <p className="cart-price">
            //       ${item.price}
            //     </p>


            //     <div className="quantity">


            //       <button
            //         onClick={()=>dispatch(decreaseQty(item.id))}
            //       >
            //         <Minus size={18}/>
            //       </button>


            //       <span>
            //         {item.qty}
            //       </span>


            //       <button
            //         onClick={()=>dispatch(increaseQty(item.id))}
            //       >
            //         <Plus size={18}/>
            //       </button>


            //     </div>


            //   </div>



            //   <button
            //     className="delete-btn"
            //     onClick={()=>dispatch(RemoveInCart(item.id))}
            //   >

            //     <Trash2 size={22}/>

            //   </button>

            //   {/* <p>quantity: {item.qty}</p> */}


            // </div>

            <CartItemComponent item={item} />

          ))}


        </div>



        <div className="cart-summary">


          <h2>
            Order Summary
          </h2>


          <div className="summary-row">

            <span>
              Total Items
            </span>

            <span>
              {/* {cartItems.length} */}
              {totalProductCount}
            </span>

          </div>



          <div className="summary-row">

            <span>
              Total Price
            </span>

            <span>
              ${totalPrice.toFixed(2)}
              {/* $55500 */}
            </span>

          </div>



          <button className="checkout-btn">
            Checkout
          </button>


        </div>


      </div>

    )}


  </div>
);
}
