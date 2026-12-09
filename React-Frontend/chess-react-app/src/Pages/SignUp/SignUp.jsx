import React from "react"
import { useState } from 'react';
import api from "../../api/axiosInstance";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";

function SignUp(){

	const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
	const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('http://localhost:3001/register', {
                name,
                password
            });

            if (response.data.success) {
                setName('')
                setPassword('')
                setMessage('')
                navigate('/')
            } else {
                setMessage("Registratie mislukt.");
            }
        } catch (error) {
            console.error("Registratiefout:", error);
            setMessage("Er is iets misgegaan bij het registreren.");
        }
    };



return(
		<>
		<div className="addUser sign-up-page">
			<h3>Sign Up</h3>
			<form action="" onSubmit={handleSubmit} className="addUserForm">
				<div className="inputGroup">
					<label htmlFor="name">Name</label>
					<input 
						type="text" 
						id="name"
						value={name}
						placeholder="Enter your Name"
						autoComplete="username"
						onChange={(e) => setName(e.target.value)}
						required
					/>
				
					<label htmlFor="password">Password</label>
					<input 
						type="password"
						id="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Enter password"
						autoComplete="new-password"
						required
					/>
					<button type="submit" className="btn btn-success">
						Sign Up	
					</button>
				</div>
			</form>
			{message && <p>{message}</p>}
			<div className="login">
				<p>Already have an account? </p>
				<Link to="/login" type="submit" className="btn btn-primary">
					Login	
				</Link>
			</div>
		</div>

		</>
	)

}

export default SignUp