import React from "react"
import "./SignUp.css";
import { Link } from "react-router-dom";

function SignUp(){
return(
		<>
		<div className="addUser">
			<h3>Sign Up</h3>
			<form action="" className="addUserForm">
				<div className="inputGroup">
					<label htmlFor="name">Name:</label>
					<input 
						type="text" 
						id="name"
						placeholder="Enter your Name"
						autoComplete="off"
					/>
					<label htmlFor="email">Email:</label>
					<input 
						type="email" 
						id="email"
						placeholder="Enter your Email"
						autoComplete="off"
					/>
					<label htmlFor="name">Password:</label>
					<input 
						type="Password" 
						id="Password"
						placeholder="Enter password"
						autoComplete="off"
					/>
					<button type="submit" class="btn btn-success">
						Sign Up	
					</button>
				</div>
			</form>
			<div className="login">
				<p>Already have an account? </p>
				<Link to="/login" type="submit" class="btn btn-primary">
					Login	
				</Link>
			</div>
		</div>

		</>
	)

}

export default SignUp