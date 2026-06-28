import React, { useContext } from "react";
import "./Header.css";
import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { store } from "../redux/store";
import { storeContext } from "../contextApi/MainContext";

export default function Header() {
    const counter = useSelector((store) => {
        // console.log(store.counterStore.counter);
        return store.counterStore.counter;
    })

    const cartCount = useSelector((store) => {
      // console.log(store.cartStore.cart.length)
      return store.cartStore.cart.length;
    })

    const { cart } = useContext(storeContext)

    const tCountCartContext = cart.reduce((tcount, item)=> tcount + item.quantity ,0)

  return (
    <header>
      <nav className="navbar">
        <div className="nav-container">

          {/* Logo */}
          <NavLink href="/" className="logo">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              alt="Logo"
            />
            <span>Redux</span>
          </NavLink>

          {/* Menu */}
          <div className="nav-menu">
            <ul>
              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/">
                  Home
                </NavLink>
              </li>

              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/shopping">
                  Shopping
                </NavLink>
              </li>

              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/cart">
                  Cart ({cartCount})
                </NavLink>
              </li>

              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/counter-component">
                  Context-Counter
                </NavLink>
              </li>

              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/context-products">
                  ContextProducts
                </NavLink>
              </li>

              <li>
                {/* <NavLink className="active" to="/"> */}
                <NavLink to="/context-cart">
                  ContextCart ({tCountCartContext})
                </NavLink>
              </li>




              {/* <li>
                <NavLink to="/about">
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact">
                  Contact
                </NavLink>
              </li> */}


            </ul>
          </div>

                    {/* Buttons */}
          <div className="nav-actions">
            <a href="#" className="login-btn">
              counter: {counter}
            </a>

            <a href="#" className="signup-btn">
              Get started
            </a>

            <button className="menu-btn">
              ☰
            </button>
          </div>


        </div>
      </nav>
    </header>
  );
}