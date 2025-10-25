import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Admin from './Admin/Admin'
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
        path: "",          // default child of /admin
        element: <Nav />,
        children: [
          {
            path: "create",   // ✅ becomes /admin/create
            element: <Create />
          },
          {
            path: "view",     // ✅ becomes /admin/view
            element: <View />
          },
          {
            path: "update/:id", // ✅ becomes /admin/update/:id
            element: <Update />
          }
        ]
      }
    ]
  }
]);


const App = () => {
  return (
    <>
      <ToastContainer position="top-right"></ToastContainer>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
