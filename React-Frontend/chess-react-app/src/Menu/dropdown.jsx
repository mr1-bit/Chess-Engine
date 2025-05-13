import Dropdown from 'react-bootstrap/Dropdown';
import '../Menu/menu.css'
import DropdownButton from 'react-bootstrap/DropdownButton';

function DropdownMenu() {
  return (
    <>
    <div>
    <Dropdown className='DropDown'>
      <Dropdown.Toggle variant="success" active="diabled" id="dropdown-basic" className='DropDownToggle'>
        <i class="bi bi-list menuIcon"   ></i>
      </Dropdown.Toggle>
      <Dropdown.Menu className='DropDownMenu'>
        <div className='DropDownDiv'>
          <Dropdown.Item href="/" className='DropDownItem'><i class="bi bi-house-door-fill"></i> Home</Dropdown.Item>
          <hr /> 
          <Dropdown.Item href="#/login" className='DropDownItem'><i class="bi bi-person-circle"></i> Login</Dropdown.Item>
        </div>
      </Dropdown.Menu>
    </Dropdown>
    </div>

    </>
  );
}

export default DropdownMenu;