import Dropdown from 'react-bootstrap/Dropdown';
import '../Menu/menu.css'
import DropdownButton from 'react-bootstrap/DropdownButton';


function DropdownMenu() {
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
          <Dropdown.Item href="#/login" className='DropDownItem'><i className="bi bi-box-arrow-in-right"></i> Login</Dropdown.Item>
        </div>
      </Dropdown.Menu>
    </Dropdown>
    </div>

    </>
  );
}

export default DropdownMenu;