import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Admin from './admin/Admin'
import Nav from './Admin/Nav'
import Create from './Admin/Create'
import View from './Admin/View'
import Update from './Admin/Update'
import Register from './Register/Register'
import Login from './Login/Login'
import Protected from './Register/Protected'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/home",
    element: <Protected />
  },
  {
    path: "/admin",
    element: <Admin />,
    children: [
      {
        path: "/admin",
        element: <Nav />,
        children: [
          {
            path: "/admin/create",
            element: <Create />
          },
          {
            path: "/admin/view",
            element: <View />
          },
          {
            path: "/admin/update/:id",
            element: <Update />
          }
        ]
      }]
  }
])

const App = () => {
  return (
    <>
      <ToastContainer position="top-right"></ToastContainer>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
