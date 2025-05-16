import React from "react"
import "./loginPage.css";
import { Link } from "react-router-dom";

function Login(){
return(
		<>
		<div className="addUser">
			<h3>Sign in</h3>
			<form action="" className="addUserForm">
				<div className="inputGroup">
				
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
					<button type="submit" class="btn btn-primary">
						Login
					</button>
				</div>
			</form>
			<div className="login">
				<p>Dont have an account </p>
				<Link to="/signup" type="submit" class="btn btn-primary">
					Sign up	
				</Link>
			</div>
		</div>

		</>
	)

}

export default Login