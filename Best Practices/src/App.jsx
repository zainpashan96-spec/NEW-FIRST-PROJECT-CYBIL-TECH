import './App.css'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import Portfolio from './pages/Portfolio/Portfolio'
import Contact from './pages/Contact/Contact'
import Blog from './pages/Blog/Blog'
import CustomerSoftwareDevelop from "./pages/Home_first/CustomerSoftwareDevelop"
import WebsiteDesighDevelop from "./pages/Home_second/WebsiteDesign&Develop"
import ShopifyStoreDevelop from "./pages/Home_third/ShopifyStoreDevelop"
import WordPressDevelop from "./pages/Home_four/WordpressWebDevelop"
import ECommerceWebsiteDevelop from "./pages/Home_five/e-CommerceWebsite"
import CusSoftDevelopBlog from './pages/Blog_first/CusSoftDevelopBlog'
import NewBlogs from './pages/Blog_second/NewBlogs'
import CybilTechBlog from './pages/Blog_third/CybilTechBlog'

import AppLayout from "./components/Layouts/Layout"

import { createBrowserRouter, RouterProvider } from "react-router-dom"

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/about',
          element: <About />,
        },
        {
          path: '/services',
          element: <Services />,
        },
        {
          path: '/portfolio',
          element: <Portfolio />,
        },
        {
          path: '/contact',
          element: <Contact />,
        },
        {
          path: '/blog',
          element: <Blog />,
        },
        {
          path: '/customerSoftwareDevelop',
          element: <CustomerSoftwareDevelop />,
        },
        {
          path: '/websiteDesighDevelop',
          element: <WebsiteDesighDevelop />,
        },
        {
          path: '/shopifyStoreDevelop',
          element: <ShopifyStoreDevelop />,
        },
        {
          path: '/wordPressDevelop',
          element: <WordPressDevelop />,
        },
        {
          path: '/eCommerceWebsiteDevelop',
          element: <ECommerceWebsiteDevelop />,
        },
        {
          path: '/cusSoftDevelopBlog',
          element: <CusSoftDevelopBlog />,
        },
        {
          path: '/newBlogs',
          element: <NewBlogs />,
        },
        {
          path: '/cybilTechBlog',
          element: <CybilTechBlog />,
        },
      ]
    },
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
