import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios"
import "./Shopping.css"
import ProductCard from './ProductCart'

export default function Shopping() {
    const [productData, setProductData] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchProductsData = async() => {
        try {
            const response = await axios.get("https://fakestoreapi.com/products");
            console.log(response.data)
            setProductData(response.data)
            setLoading(false)
        } catch(error) {
            console.log("Error: Product not get by API", error.message)
            setLoading(false)
        }
    }

    useEffect(()=>{
        fetchProductsData();
    },[])

  if (loading) {
    return (
        <div className="loader-container">
            <div className="spinner"></div>
            <h2>Loading...</h2>
        </div>
    );
}

    return (<>
        {/* <div>Shopping</div> */}
                
        <div className="products-container">

            {
            productData.map((product)=>(
                
                <ProductCard
                key={product.id}
                product={product}
                />

            ))
            }

        </div>

    </>)
}
