import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Nav from "./components/Nav";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Login from "./pages/Login";
import Brands from "./pages/Brands";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Homeliving from "./pages/Homeliving";



function App() {
  return(
  <div>
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/women" element={<Women/>}/>
      <Route path="/men" element={<Men/>}/>
      <Route path="/kids" element={<Kids/>}/>
      <Route path="/profile" element={<Login/>}/>
      <Route path="/brands" element={<Brands/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/home-living" element={<Homeliving/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  </div>
  )
}
export default App;