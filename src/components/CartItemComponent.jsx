import React from 'react'
import { Trash2, Plus, Minus } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux'
import { RemoveInCart, increaseQty, decreaseQty, quantityChanage } from '../redux/cartSlice';

export default function ({item}) {
    const dispatch = useDispatch()
    
    const qtyChange = (type) => {
        let finalQty = item.qty;
        const productid = item.id;

        if(type === "+") {
            finalQty = item.qty + 1;
        } else {
            if(item.qty > 1) {
                finalQty = item.qty -1;
            }
        }
        // console.log(finalQty)
        dispatch(quantityChanage({productid, finalQty}))
    }
  return (
     <div className="cart-card" key={item.id}>


              <img
                src={item.image}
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
                    // onClick={()=>dispatch(decreaseQty(item.id))}
                    onClick={()=>qtyChange("-")}
                  >
                    <Minus size={18}/>
                  </button>


                  <span>
                    {item.qty}
                  </span>


                  <button
                    // onClick={()=>dispatch(increaseQty(item.id))}
                    onClick={()=>qtyChange("+")}
                  >
                    <Plus size={18}/>
                  </button>


                </div>


              </div>



              <button
                className="delete-btn"
                onClick={()=>dispatch(RemoveInCart(item.id))}
              >

                <Trash2 size={22}/>

              </button>

              {/* <p>quantity: {item.qty}</p> */}


            </div>
  )
}
