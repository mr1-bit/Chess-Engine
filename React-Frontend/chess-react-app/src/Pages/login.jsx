import React from "react"
// import "./loginPage.css";

function Login(){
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
					<label htmlFor="email">Email:</label>
					<input 
						type="email" 
						id="email"
						placeholder="Enter your Email"
						autoComplete="off"
					/>
				
				</div>
			</form>
		</div>

		</>
	)

}

export default Login