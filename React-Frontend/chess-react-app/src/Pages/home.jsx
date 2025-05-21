import Board from '../Board/Board.jsx'

import "../index.css";
import AppContext from '../context/context';


function Home(){


	return (
    		<>

			{/* <AppContext.Provider value={{}}> */}
			<div className='BoardContainer'>
							<Board/>
							</div>
			{/* </AppContext.Provider> */}
				
		
			
		</>
        		
    		
  	)
}

export default Home