import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cart: localStorage.getItem("CART") ? JSON.parse(localStorage.getItem("CART")) : [],
    },

    reducers: {
        AddInCart: (state, actions) => {
            let product = actions.payload
            // console.log(product)
            state.cart = [ product, ...state.cart ]
            // console.log(state.cart)
            localStorage.setItem("CART", JSON.stringify(state.cart))
        },

        RemoveInCart: (state, actions) => {
            let productid = actions.payload
            state.cart = state.cart.filter((item) => item.id !== productid)
            localStorage.setItem("CART", JSON.stringify(state.cart))

        },

        increaseQty: (state, actions) => {
            let productid = actions.payload
            console.log(productid)
            let item = state.cart.find((items) => items.id === productid)
            if(item) {
                item.qty++;
            }
            // console.log()
            localStorage.setItem("CART", JSON.stringify(state.cart))

        },

        decreaseQty: (state, actions) => {
            // console.log("decreaseQty function called")
            let productid = actions.payload
            // console.log(productid)
            let item = state.cart.find((items) => items.id === productid)
            // console.log(item)
            if(item && item.qty>1) {
                item.qty--;
            }
            localStorage.setItem("CART", JSON.stringify(state.cart))
        },

        quantityChanage: (state, actions) => {
            let { productid, finalQty } = actions.payload

            state.cart = state.cart.filter((item) => {
                if(item.id === productid) {
                    item.qty = finalQty
                }
                return item;
            })
        },

    }
})

export const { AddInCart, RemoveInCart, increaseQty, decreaseQty, quantityChanage } = cartSlice.actions;
export default cartSlice.reducer;