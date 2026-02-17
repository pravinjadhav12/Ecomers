import './App.css'
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Products from './Components/Pages/Products';
import ProductDetails from './Components/Pages/ProductDetails';
import { CartProvider } from './Components/Pages/CartContext';
import Cart from './Components/Pages/Cart';
import { ThemeContent } from './Components/Theme/ThemeContent';
import Checkout from './Components/Pages/Checkout'
// import { FavouritesProvider } from './Components/Pages/Favourites';
import OrderSuccess from './Components/Pages/OrderSuccess';
import Footer from './Components/Footer';
import TrackOrder from './Components/TrackOrder';


function App() {
  
  return (
    <>
    <BrowserRouter>
    
 <CartProvider>
 {/* <FavouritesProvider> */}
 <ThemeContent>
 <Navbar/>

<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/products' element={<Products/>}/>
  <Route path="/product-dect/:productId" element={<ProductDetails />} />
  <Route path='/cart' element={<Cart />} /> 
  <Route path='/checkout' element={<Checkout/>}/>
  <Route path='/order-success' element={<OrderSuccess/>}/>
 
 {/* dummy */}

<Route path="/track-order" element={<TrackOrder />} />

</Routes>
<Footer/>
    </ThemeContent>
 {/* </FavouritesProvider> */}
 </CartProvider>

    </BrowserRouter>
    </>
  )
}

export default App
