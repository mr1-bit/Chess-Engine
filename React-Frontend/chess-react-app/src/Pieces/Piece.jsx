
import {useAppContext}from '../context/context';



// context.js or context.tsx


const Piece = ({ piece, file, rank }) => {
    
    
    const {appState, dispatch} = useAppContext();

    const {turn, position} = appState;
    
    const {currentPosition} = position[position.length - 1];

    const getMoves = () => {
        const moves = [];
        const us = piece[0];

        const enemy = us === 'w' ? 'b' : 'w';

        const direction = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ]

        direction.forEach(dir => {
            for (let i = 0; i < 8; i++) {
               const y = rank + (i * dir[0]);
               const x = file + (i * dir[1]);
               if(currentPosition?.[x]?.[y] === undefined) break;

               if(currentPosition[x][y].startsWith(enemy) ){
                    moves.push([x, y]);
                    break;
                }
                if(currentPosition[x][y].startsWith(us)){
                    break;
                }

                moves.push([x, y]);

               }
           
                
            })

        return moves;
         
        
    }

    const onDragStart = (event) => {
        event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`);
        event.dataTransfer.effectAllowed = "move";
        setTimeout(() => {
               event.target.style.display = "none";
        }, 0);

        if(turn == piece[0]) {
            const candidateMoves = getMoves()
            console.log(candidateMoves);
        }
     
    }

    const onDragEnd = (event) => event.target.style.display = "block";
    
    

    return <div 
    className={`piece ${piece} p-${file}${rank}`}
    draggable={true}
    onDragStart={onDragStart}
    onDragEnd={onDragEnd}
    ></div>
}

export default Piece;
