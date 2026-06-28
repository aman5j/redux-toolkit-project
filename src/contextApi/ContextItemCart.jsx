import React, { useContext } from 'react'
import { Trash2, Plus, Minus } from "lucide-react";
import { storeContext } from './MainContext';

export default function ContextItemCart({item}) {
    const { removeToCart, 
        quantityChangeFunction,
        increaseQuantity,
        decreaseQuantity,
    } = useContext(storeContext)

    const qtyChange = (type) => {
    const productid = item.id;
    let finalQty = item.quantity;

    if(type === "+"){
        finalQty++;
    }

    if(type === "-" && item.quantity > 1){
        finalQty--;
    }

    quantityChangeFunction(productid, finalQty);
    };
    
    // const qtyChange = (type) => {
    //     let finalQty = item.quantity;
    //     const productid = item.id;

    //     if(type === "+") {
    //         finalQty = item.quantity + 1;
    //     } else {
    //         if(item.quantity > 1) {
    //             finalQty = item.quantity -1;
    //         }
    //     }
    //     quantityChangeFunction(productid, finalQty);
    // }

  return (
     <div className="cart-card" key={item.id}>


              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-image"
              />


              <div className="cart-info">

                <h3>
                  {item.title}
                </h3>


                <p className="cart-price">
                  ${item.price}
                </p>


                <div className="quantity">


                  <button
                    // onClick={()=>qtyChange("-")}
                    onClick={()=> decreaseQuantity(item.id)}
                  >
                    <Minus size={18}/>
                  </button>


                  <span>
                    {item.quantity}
                  </span>


                  <button
                    // onClick={()=>qtyChange("+")}
                    onClick={()=> increaseQuantity(item.id)}
                  >
                    <Plus size={18}/>
                  </button>


                </div>


              </div>



              <button
                className="delete-btn"
                onClick={()=> removeToCart(item.id)}
              >

                <Trash2 size={22}/>

              </button>

              {/* <p>quantity: {item.qty}</p> */}


            </div>
  )
}
