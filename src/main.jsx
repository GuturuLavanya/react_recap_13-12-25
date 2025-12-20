import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Test from './components/test.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx'
import CustomCoursels from './components/Coursels';
import Customspinner from './components/customSpinner.jsx'
import DisplayProducts from './components/fetchProducts.jsx'
import Profile from './components/classBasedcomponent.jsx'
import Profile1 from './components/classBasedcomponent2.jsx'
import Counter from './components/setstate.jsx'
let content=false
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Test /> */}
    {/* <CustomNavbar/>
    <CustomCoursels/> */}
    <Counter/>
    {/* {content?<DisplayProducts/>:<Customspinner/>} */}
    {/* <Profile />
     <Profile1/> */}
    {/* <Customspinner/>
    <DisplayProducts/> */}
    {/* {content?<Profile/>:<Profile1/>} */}

  </StrictMode>,
)
