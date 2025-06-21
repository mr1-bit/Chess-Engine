import { useAppContext } from '../context/context.jsx';
import { closePopup, closePopupMate } from '../reducer/actions/popup.jsx';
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
    // Show nothing if ongoing
    if(appState.statusPopup === "Ongoing" || appState.statusPopup === "ongoing")
        return null;

    // Show promotion box if promoting
    if(appState.statusPopup === "Promoting" || appState.statusPopup === "promotion")
        return <div className="popup"><PromotionBox onClosePopup={onClosePopup} /></div>;

    // Show checkmate popup
    if(appState.statusPopup === "mate" || appState.statusPopup === "Mate") {
        return (
            <div className="popup">
                <div className="popup-inner">
                    <h2>Checkmate!</h2>
                    <button onClick={onClosePopupMate}>Close</button>
                </div>
            </div>
        );
    }

    // Show check popup
    if(appState.statusPopup === "check" || appState.statusPopup === "Check") {
        return (
            <div className="popup">
                <div className="popup-inner">
                    <h2>Check!</h2>
                    <button onClick={onClosePopup}>Close</button>
                </div>
            </div>
        );
    }

    return null;
};

export default Popup;