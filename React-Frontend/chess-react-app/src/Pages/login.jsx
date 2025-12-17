import React from 'react'
import { useState } from 'react'
import api from '../api/axiosInstance'
import axios from 'axios'
import './loginPage.css'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      const response = await api.post('http://localhost:3001/login', {
        name,
        password,
      })

      if (response.data.success) {
        setMessage('Ingelogd als: ' + response.data.user.name)
        localStorage.setItem('token', response.data.token)
        window.dispatchEvent(new Event('storage'))
        navigate('/')
      }
    } catch (error) {
      console.error(error)
      setMessage('Fout: ' + error.response?.data?.message || 'Er is iets misgegaan.')
    }
  }
  return (
    <>
      <div className="addUser">
        <h3>Sign in</h3>
        <form action="" onSubmit={handleSubmit} className="addUserForm">
          <div className="inputGroup">
            <label htmlFor="Name">Name:</label>
            <input
              type="text"
              id="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your Name"
              autoComplete="off"
              required
            />
            <label htmlFor="name">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="off"
              required
            />
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>
        </form>
        <div className="login">
          <p>Dont have an account </p>
          <Link to="/signup" type="submit" className="btn btn-primary">
            Sign up
          </Link>
          <p>{message}</p>
        </div>
      </div>
    </>
  )
}

export default Login
