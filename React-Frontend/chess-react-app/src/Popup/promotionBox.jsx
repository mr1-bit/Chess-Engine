import { copyPosition } from '../Board/Bits/helper/helper';
import { useAppContext } from '../context/context';
import { getNewMoveNotation } from '../Board/Bits/helper/helper';
import { clearCandidateMoves, makeNewMove } from '../reducer/actions/move';
import './promotionBox.css';

const PromotionBox = ({onClosePopup}) => {
    const options = ['q', 'r', 'b', 'n'];
  

    const { appState, dispatch } = useAppContext();
    const { promotionSquare } = appState;

    if (!promotionSquare) return null;

      const color = promotionSquare.x === 7 ? 'w' : 'b';

    const x = promotionSquare.x;
    const y = promotionSquare.y;

    const getPromotionBoxPosition = () => {
        const style = {}
        if(x ===7)
            style.top = '-9.8%'
        else 
             style.top = '97.5%'

        if (y <= 1) 
            style.left = '0%';
        else if (y >= 6) 
            style.right = '0%';
        else
            style.left = `${ 12.5 * y - 20}%`;

        return style;
    }


    const onClick = (option) => {
        onClosePopup();
        const newPosition = copyPosition(appState.position[appState.position.length - 1]);
        newPosition[promotionSquare.rank][promotionSquare.file] = '';
        newPosition[promotionSquare.y][promotionSquare.x] = color + option;

         const newMove = getNewMoveNotation({
            ...promotionSquare,
            position: appState.position[appState.position.length - 1],
            promotesTo: option,
            piece: promotionSquare.x === 7 ? "wp" : "bp",
        });

        dispatch(clearCandidateMoves());
        dispatch(makeNewMove({newPosition, newMove}));
    }

    return (
        <div className="popup-inner promotion-box" style={getPromotionBoxPosition()}>
            {options.map(option =>
                 <div 
                 className={`piece ${color}${option}`} key={option}
                 onClick={() => onClick(option)}>
                  </div>)}
        </div>
    );
}

export default PromotionBox;
