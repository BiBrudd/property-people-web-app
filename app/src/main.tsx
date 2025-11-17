import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './ui/App'
import SignUp from './ui/pages/SignUp'
import LoginMFA from './ui/pages/LoginMFA'
import NewJob from './ui/pages/NewJob'
import Providers from './ui/pages/Providers'
import Checkout from './ui/pages/Checkout'
import Rate from './ui/pages/Rate'

const router = createBrowserRouter([
  { path: '/', element: <App />,
    children: [
      { path: '/signup', element: <SignUp /> },
      { path: '/login', element: <LoginMFA /> },
      { path: '/new-job', element: <NewJob /> },
      { path: '/providers', element: <Providers /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/rate', element: <Rate /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>)
