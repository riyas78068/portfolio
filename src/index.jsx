import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { route } from './route/Route'



var root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router={route}/>)