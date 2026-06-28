import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import React from 'react'

export const storeContext = createContext();

export default function MainContext({children}) {
    const [count, setCount] = useState(0)
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [cart, setCart] = useState([])

    const addToCart = (product) => {
        setCart((prevCart) => {
            const isExist = prevCart.find((item) => item.id === product.id)

            if(isExist) {
                return prevCart.map((item) => item.id === product.id ? {...item, quantity : item.quantity + 1} : item)
            }
            return [...prevCart, {...product, quantity: 1}]
        })

        console.log(cart)
    }

    const removeToCart = (productid) => {
        setCart((prevCart) => {
            return prevCart.filter((item) => item.id !== productid)
        })
    }

    const quantityChangeFunction = (productid, fqty) => {
        setCart((prevCart) => {
            return prevCart.map((item) => {
                if(item.id === productid) {
                    item.quantity = fqty
                }

                return item;
            })
        })
    }

    const increaseQuantity = (productid) => {
        setCart(prev => prev.map((item) =>
            item.id === productid ? {...item, quantity: item.quantity+1} : item
        ))
    }

    const decreaseQuantity = (productid) => {
        setCart(prev => prev.map((item) => 
            (item.id === productid && item.quantity > 1) ? { ...item, quantity: item.quantity-1} : item
        ))
    }


    const fetchApiData = async()=>{
        try{
            const response = await fetch("https://dummyjson.com/products/category/smartphones")
            if(!response.ok) {
                throw new Error("Server Not Responding!!!!")
            }
            const data = await response.json();
            setProducts(data.products)
            // console.log(data)
            setLoading(false)
        } catch(err) {
            setError(err.message)
            setLoading(false)
        }
        console.log(cart)
    }

    useEffect(()=>{
        fetchApiData();
    },[])

    const globalobject = {
        count, setCount,
        products, error, loading,
        cart, setCart, 
        addToCart, removeToCart, quantityChangeFunction,
        increaseQuantity, decreaseQuantity
    }

  return (
    <storeContext.Provider value={globalobject}>
        {children}
    </storeContext.Provider>
  )
}
