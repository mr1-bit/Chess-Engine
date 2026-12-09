import Dropdown from 'react-bootstrap/Dropdown'
import '../Menu/menu.css'
import DropdownButton from 'react-bootstrap/DropdownButton'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axiosInstance'

function DropdownMenu() {
  const [loggedIn, setLoggedIn] = useState(false)
  const navigate = useNavigate()

  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api
        .get('http://localhost:3001/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(res => {
          setIsAdmin(res.data.profile.is_admin === 1)
        })
        .catch(() => setIsAdmin(false))
    }
  }, [loggedIn])

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem('token'))

    const handler = () => setLoggedIn(!!localStorage.getItem('token'))
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.dispatchEvent(new Event('storage'))
    setLoggedIn(false)
    setIsAdmin(false)
    navigate('/login')
  }

  return (
    <>
      <div>
        <Dropdown className="DropDown">
          <Dropdown.Toggle variant="dark" id="dropdown-basic" className="DropDownToggle">
            <i className="bi bi-list menuIcon"></i>
          </Dropdown.Toggle>
          <Dropdown.Menu className="DropDownMenu">
            <div className="DropDownDiv">
              {isAdmin && (
                <Dropdown.Item href="#/admin" className="DropDownItem">
                  Admin panel
                </Dropdown.Item>
              )}
              <Dropdown.Item href="/" className="DropDownItem">
                <i className="bi bi-house-door-fill"></i> Home
              </Dropdown.Item>
              {loggedIn && (
                <Dropdown.Item href="#/profile" className="DropDownItem">
                  <i className="bi bi-person-circle"></i> Profile
                </Dropdown.Item>
              )}
              {!loggedIn ? (
                <Dropdown.Item href="#/login" className="DropDownItem">
                  <i className="bi bi-box-arrow-in-right"></i> Login
                </Dropdown.Item>
              ) : (
                <Dropdown.Item as="button" onClick={handleLogout} className="DropDownItem">
                  <i className="bi bi-box-arrow-left"></i> Logout
                </Dropdown.Item>
              )}
            </div>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </>
  )
}

export default DropdownMenu
