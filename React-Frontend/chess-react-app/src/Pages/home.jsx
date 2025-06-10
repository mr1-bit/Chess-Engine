import Board from '../Board/Board.jsx'
import MoveHistory from '../move_history/history.jsx';
import "../index.css";
import AppContext from '../context/context';
import "./home.css"


function Home(){


	return (
    		<>
		<div className='HomeContainer'>
			{/* <AppContext.Provider value={{}}> */}
			<div className='BoardContainer'>
							<Board/>
			</div>
			{/* </AppContext.Provider> */}
		<MoveHistory/>		
		
		</div>
		</>
        		
    		
  	)
}

export default Home