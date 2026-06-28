import React from 'react'
import Header from '../pages/Header'
import Footer from '../pages/Footer'
import { Outlet } from "react-router-dom"
import { Provider } from "react-redux"
import { store } from '../redux/store'
import MainContext from '../contextApi/MainContext'


export default function MainLayout() {
  return (
    <>
    <Provider store={store}>
      <MainContext>
        <Header/>
        <Outlet/>
        <Footer/>
      </MainContext>
    </Provider>
    </>
  )
}
