
import './App.css'
import Header from './Components/Header';
import Home from './Components/Home';
import Products from './Components/Products';
import Recipes from './Components/Recipes';
import{BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './Components/Register';
import Login from './Components/Login';
import Gallery from './Components/Gallery';
import ForgetPassword from './Components/ForgetPassword';
import Photos from './Components/Photos';
import Users from './Components/Users';
function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/user' element={<Users/>}/> 
        <Route path='/forgot-password' element={<ForgetPassword/>}/> 
        <Route path='/gal' element={<Gallery/>}/> 
        <Route path='/login' element={<Login/>}/> 
        <Route path='/register' element={<Register/>}/> 
        <Route path='/header' element={<Header/>}/> 
        <Route path='/home' element={<Home/>}/> 
        <Route path='/recipes' element={<Recipes/>}/> 
        <Route path='/products' element={<Products/>}/> 
        <Route path='/photos' element={<Photos/>}/> 
      </Routes>
      </BrowserRouter> 
    </>
  )
}

export default App;
