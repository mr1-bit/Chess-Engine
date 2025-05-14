// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import { HashRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import "../index.css";
import  Home  from '../pages/home';
import  Login  from '../Pages/login';
import Layout from '../layout';
import DropdownMenu from '../Menu/dropdown';


function App() {

    return(

      <>
      <DropdownMenu />
       <Router>
         <Routes>
           <Route element={<Layout/>}>
             <Route path="/" element={<Home/>}/>
             <Route path="/Login" element={<Login/>}/>
           </Route>
         </Routes>
       </Router>
      </>
      

    );
}

export default App
