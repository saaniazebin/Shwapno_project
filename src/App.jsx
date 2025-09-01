
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Page/Home'
import About from './Page/About'
import RootLayout from './components/RootLayout'
import Shop from './Page/Shop'

let router=createBrowserRouter(createRoutesFromElements(
  <Route element={<RootLayout/>}>
    <Route index element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/shop' element={<Shop/>}></Route>
  </Route>
))
function App() {

  return (
    <>
      <RouterProvider router={router}/>
      
    </>
  )
}

export default App
