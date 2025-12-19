import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Test from './components/test.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx'
import CustomCoursels from './components/Coursels';
import {Example} from './components/customSpinner.jsx'
import DisplayProducts from './components/fetchProducts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Test /> */}
    <CustomNavbar/>
    
    <CustomCoursels/>
    <Example/>
    <DisplayProducts/>
  </StrictMode>,
)
