import Dropdown from 'react-bootstrap/Dropdown';
import '../Menu/menu.css'
import DropdownButton from 'react-bootstrap/DropdownButton';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DropdownMenu() {
    const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem('token'));
    // Listen for storage changes (optional, for multi-tab support)
    const handler = () => setLoggedIn(!!localStorage.getItem('token'));
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
    navigate('/login');
  };

  return (
    <>
    <div>
    <Dropdown className='DropDown'>
      <Dropdown.Toggle variant="success"  id="dropdown-basic" className='DropDownToggle'>
        <i className="bi bi-list menuIcon"   ></i>
      </Dropdown.Toggle>
      <Dropdown.Menu className='DropDownMenu'>
        <div className='DropDownDiv'>
          <Dropdown.Item href="/" className='DropDownItem'><i className="bi bi-house-door-fill"></i> Home</Dropdown.Item>
          <Dropdown.Item href="#/profile" className='DropDownItem'><i className="bi bi-person-circle"></i> Profile</Dropdown.Item>
          {!loggedIn ? (
              <Dropdown.Item href="#/login" className='DropDownItem'><i className="bi bi-box-arrow-in-right"></i> Login</Dropdown.Item>
          ) : (
              <Dropdown.Item as="button" onClick={handleLogout} className='DropDownItem'><i className="bi bi-box-arrow-left"></i> Logout</Dropdown.Item>
          )}
            </div>
      </Dropdown.Menu>
    </Dropdown>
    </div>

    </>
  );
}

export default DropdownMenu;