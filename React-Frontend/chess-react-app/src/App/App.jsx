import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import '../index.css';
import Home from '../pages/home';
import LoginPage from '../Pages/login';
import Profile from '../Pages/profile';
import Layout from '../layout';
import DropdownMenu from '../Menu/dropdown';
import Signup from '../Pages/SignUp/SignUp';
import AppContext from '../context/context';
import Board from '../Board/Board';
import { useReducer } from 'react';
import { reducer } from '../reducer/reducer';
import { initGameState } from './appConstants';
import AdminPanel from "../Pages/AdminPanel";


function App() {
  const [appState, dispatch] = useReducer(reducer, initGameState);
  // console.log(appState)

  return (
    <AppContext.Provider value={{ appState, dispatch }}>
      
      <Router>
        <DropdownMenu />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/Login" element={<LoginPage />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </Router>
    </AppContext.Provider>
  );
  
}

export default App;
