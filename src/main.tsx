import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './Pages/Root/Root'
import Blog from './Pages/Blog/Blog'
import NewLatter from './Pages/NewLatter/NewLatter'
import { Provider } from 'react-redux'
import { store } from './redux/Store/store'
import AboutBlog from './Pages/AboutBlog/AboutBlog'

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "",
        element: <Blog/>
      },{
        path: "newLatter",
        element: <NewLatter/>
      },{
        path : "aboutBlog/:id",
        element : <AboutBlog/>
      },
      
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={routes} />
    </Provider>
  </StrictMode>
)
