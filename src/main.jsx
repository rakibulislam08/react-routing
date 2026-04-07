import { Children, Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { createBrowserRouter, useParams } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './Components/Roots/Roots.jsx';
import Homr from './Components/Homr/Homr.jsx';
import Navbar from './Components/Navbar/Navbar.jsx';
import Footer from './Components/Footer/Footer.jsx';
import Cards from './Components/Cards/Cards.jsx';
import Users from './Components/Users/Users.jsx';
import Info from './Components/Info/Info.jsx';
import Details from './Components/Details/Details.jsx';

// const usersPromiesd = fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json());

const infoPromised = fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      { index: true, Component: Homr },
      { path: "navbar", Component: Navbar },
      { path: "footer", Component: Footer },
      { path: "homr", Component: Homr },
      { path: "cards", Component: Cards },
      {
        path: "Users", Component: Users,
        loader: () => fetch("https://jsonplaceholder.typicode.com/users")
      },
      {
        path: "info",
        element: <Suspense fallback={<h6>Users Data is loading</h6>}>
          <Info infoPromised={infoPromised}></Info>
        </Suspense>
      },
      {
        path: 'users/:userId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: Details,

      }
    ]
  }
]
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
