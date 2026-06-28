import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './components/Home'
import UserList from './components/UserList'
import AddUser from './components/AddUser'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from './components/MainLayout'
import NotFound from './pages/NotFound'
import About from './pages/About'
import Contact from './pages/Contact'
import Shopping from './pages/Shopping'
import Cart from './pages/Cart'
import CounterComponent from './contextApi/CounterComponent'
import ContextProducts from './contextApi/ContextProducts'
import ContextCart from './contextApi/ContextCart'



function App() {
  const [count, setCount] = useState(0)

  const router = createBrowserRouter([{
    path: "/",
    element: <MainLayout/>,
    errorElement: <NotFound/>,

    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "/about",
        element: <About/>
      },
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/shopping",
        element: <Shopping/>
      },
      {
        path: "/cart",
        element: <Cart/>
      },
      {
        path: "/counter-component",
        element: <CounterComponent/>
      },
      {
        path: "/context-products",
        element: <ContextProducts/>
      },
      {
        path: "/context-cart",
        element: <ContextCart/>
      },
    ]
  }])

  return (
    <>
      {/* <BrowserRouter>
        <Routes>
          <Route path='' element={<Home/>} />
          <Route path='/userlist' element={<UserList/>} />
          <Route path='/adduser' element={<AddUser/>} />

        </Routes>
      </BrowserRouter> */}
      
      <RouterProvider router={router}/>
    </>
  )
}

export default App
