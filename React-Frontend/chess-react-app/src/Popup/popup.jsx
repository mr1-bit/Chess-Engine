import { useAppContext } from '../context/context.jsx';
import { closePopup } from '../reducer/actions/popup.jsx';
import './popup.css';
import PromotionBox from './promotionBox.jsx';

const popup = () =>{
    const onClosePopup = () => {
        dispatch(closePopup());
    };

    const {appState, dispatch} = useAppContext();
    // console.log("appState", appState);

   if(appState.statusPopup === "Ongoing")
    return null;

   


    else return <div className="popup">
            <PromotionBox onClosePopup={onClosePopup} />
        </div>;

        
    
}
export default popup;