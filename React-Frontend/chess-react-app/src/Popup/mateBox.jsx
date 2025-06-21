import React from "react";
// import "./popup.css";
import { useAppContext } from "../context/context";
import { closePopup } from "../reducer/actions/popup";
   const {appState, dispatch} = useAppContext();

    const onClose = () => {
        dispatch(closePopup());
    };

export const MateBox = ({ onClose }) => (
  <div className="popup">
    <div className="popup-inner">
      <h2>Checkmate!</h2>
      <p>The game is over.</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);
