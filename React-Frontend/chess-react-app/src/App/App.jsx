// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import { HashRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import "../index.css";
import  Home  from '../Pages/home';
import  LoginPage  from '../Pages/login';
import Layout from '../layout';
import DropdownMenu from '../Menu/dropdown';
import Signup from '../Pages/SignUp/SignUp';


function App() {

    return(

      <>
      
       <Router>
        <DropdownMenu />
         <Routes>
           <Route element={<Layout/>}>
             <Route path="/" element={<Home/>}/>
             <Route path="/Login" element={<LoginPage/>}/>
             <Route path="/signup" element={<Signup/>}/>
           </Route>
         </Routes>
       </Router>
      </>
      

    );
}

export default App
