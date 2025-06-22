import { setUserColor } from "../reducer/actions/game.jsx";
import { useAppContext } from "../context/context.jsx";
import "./color.css";

const SwapColorsButton = () => {
    const { appState, dispatch } = useAppContext();
    const handleSwap = () => {
        const newColor = appState.userColor === "w" ? "b" : "w";
        appState.isHuman === "w" ? true  : false;
        dispatch(setUserColor(newColor));
        
    };
    // Disable if any moves have been made
    const disabled = appState.movesList.length > 0;

    return (
        <button className="swap-button" onClick={handleSwap} disabled={disabled}>
            Swap Colors (You: {appState.userColor === "w" ? "White" : "Black"})
        </button>
    );
};

export default SwapColorsButton;