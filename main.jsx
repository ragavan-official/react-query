import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home.jsx'
import Regular from './Regular.jsx'
import Reactqueryfetch from './Reactqueryfetch.jsx'
import One from './Onclickfetch.jsx'
import Querybyid from './querybyid.jsx'
import Pagination from './pagination.jsx'
import Infinitescroll from './Infinitescroll.jsx'
import Usequey from './usequey.jsx'
import Crud from './Crud.jsx'
const queryClient = new QueryClient()

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/home', element: <Home /> },
  { path: '/regular', element: <Regular /> },
  { path: '/queryfetch', element: <Reactqueryfetch /> },
  { path: '/queryfetch/:postId', element: <Querybyid/> },
  {path:"/one",element:<One/>},
  {path:"/page",element:<Pagination/>},
  {path:"/infinte",element:<Infinitescroll/>},
  {path:"/usequery" , element:<Usequey/>},
  {path:"/crud",element:<Crud/>}

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
)
