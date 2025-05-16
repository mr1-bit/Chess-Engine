// Example: AppProvider.jsx
import AppContext from '../context/context';
import { useReducer } from 'react';
import { createPosition, copyPosition } from "../Board/Bits/helper/helper.jsx";

const initialState = {
  appState: {
    turn: 'w',
    position: [{ currentPosition: createPosition()}]
  },
  dispatch: () => {}
};

export const AppProvider = ({ children }) => {
  // Replace with your reducer logic if needed
  const [state, dispatch] = useReducer((s, a) => s, initialState);

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};