import { useAppContext } from '../context/context.jsx';
import { closePopup, closePopupDraw, closePopupMate } from '../reducer/actions/popup.jsx';
import './popup.css';
import PromotionBox from './promotionBox.jsx';


const Popup = () => {
    const {appState, dispatch} = useAppContext();

    const onClosePopup = () => {
        dispatch(closePopup());
    };

     const onClosePopupMate = () => {
        dispatch(closePopupMate());
    };
     const onClosePopupDraw = () => {
        dispatch(closePopupDraw());
    };
    // Show nothing if ongoing
    if(appState.statusPopup === "Ongoing" || appState.statusPopup === "ongoing")
        return null;

    // Show promotion box if promoting
    if(appState.statusPopup === "Promoting" || appState.statusPopup === "promotion")
        return <div className="popup"><PromotionBox onClosePopup={onClosePopup} /></div>;

    // Show checkmate popup
    if(appState.statusPopup === "mate" || appState.statusPopup === "Mate") {
        const winnerColor = appState.turn === "w" ? "Black" : "White";
        return (
            <div className="popup">
                <div className="popup-inner">
                    <h2>Checkmate!</h2>
                    <h3>{winnerColor} won!</h3>
                    <button onClick={onClosePopupMate}>Close</button>
                </div>
            </div>
        );
    }
      if(appState.statusPopup === "draw" || appState.statusPopup === "Draw") {

        return (
            <div className="popup">
                <div className="popup-inner">
                    <h2>Draw!</h2>
                    <button onClick={onClosePopupDraw}>Close</button>
                </div>
            </div>
        );
    }

    return null;
};

export default Popup;