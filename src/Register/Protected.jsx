import React from 'react'
import Login from '../Login/Login'
import Home from '../Home/Home'


const Protected = () => {
  return (
    <>
    {
        localStorage.getItem("token")?<Home/>:<Login/>
    }
    </>
  )
}

export default Protected
