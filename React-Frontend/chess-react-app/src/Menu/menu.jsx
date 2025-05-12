import { Link } from 'react-router-dom';

function Menu(){
	
	return(
		<>
			<Link to="/">
				<button>Home</button>
			</Link>
			<Link to="/login">
				<button>Login</button>
			</Link>
		</>
	);
	
}

export default Menu