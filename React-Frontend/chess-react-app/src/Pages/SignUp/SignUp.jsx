import React from "react"
import { useState } from 'react';
import api from "../../api/axiosInstance";
import axios from 'axios';
import "./SignUp.css";
import { Link } from "react-router-dom";

function SignUp(){

  const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('http://localhost:3001/register', {
                name,
                password
            });

            if (response.data.success) {
                setMessage("Account succesvol aangemaakt!");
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
		<div className="addUser">
			<h3>Sign Up</h3>
			<form action="" onSubmit={handleSubmit} className="addUserForm">
				<div className="inputGroup">
					<label htmlFor="name">Name:</label>
					<input 
						type="text" 
						id="name"
						value={name}
						placeholder="Enter your Name"
						autoComplete="off"
						onChange={(e) => setName(e.target.value)}
						required
					/>
				
					<label htmlFor="name">Password:</label>
					<input 
						type="Password" 
						id="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Enter password"
						autoComplete="off"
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