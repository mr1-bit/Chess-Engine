import Dropdown from 'react-bootstrap/Dropdown';
import '../Menu/menu.css'

function DropdownMenu() {
  return (
    <Dropdown className='dropdown'>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        Dropdown Button
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="/">home</Dropdown.Item>
        <Dropdown.Item href="#/login">Another action</Dropdown.Item>
       
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default DropdownMenu;