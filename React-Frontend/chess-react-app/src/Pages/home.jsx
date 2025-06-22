import Board from '../Board/Board.jsx'
import Control from '../Control/Control.jsx';
import MovesList from '../Control/Bits/MovesList.jsx';
import TakeBack from '../Control/Bits/TakeBack.jsx';
import SwapColorsButton from '../Control/color.jsx';



// import MoveHistory from '../move_history/history.jsx';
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
			<div className='MoveHistoryContainer'>
				{/* <MoveHistory/>	 */}
				<Control>
					<MovesList/>
					<TakeBack/>
					<SwapColorsButton/>
				</Control>
			</div>		
		
		</div>
		</>
        		
    		
  	)
}

export default Home