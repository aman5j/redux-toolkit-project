import React, { useContext } from 'react'
import { Trash2, Plus, Minus } from "lucide-react";
import { storeContext } from './MainContext';
import "./ContextCart.css"
import ContextItemCart from './ContextItemCart';


export default function ContextCart() {
    const { cart } = useContext(storeContext)

    const totalPrice = cart.reduce((tprice, item) => {
        return tprice + (item.price * item.quantity)
    },0)

    const totalProductCount = cart.reduce((tpcount, item) => {
        return tpcount + item.quantity;
    },0)

   return (
    <div className="cart-container">
  
      <h1 className="cart-title">
        Context Cart
      </h1>
  
  
      {cart.length === 0 ? (
  
        <h2 className="empty-cart">
          Your cart is empty
        </h2>
  
      ) : (
  
        <div className="cart-wrapper">
  
  
          <div className="cart-items">
  
            {cart.map((item)=>(
  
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
  
              <ContextItemCart key={item.id} item={item} />
  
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
                {totalProductCount}
              </span>
  
            </div>
  
  
  
            <div className="summary-row">
  
              <span>
                Total Price
              </span>
  
              <span>
                ${totalPrice.toFixed(2)}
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
