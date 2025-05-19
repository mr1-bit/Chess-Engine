import AppContext from '../context/context';
import { useReducer } from 'react';
import { initGameState } from '../App/appConstants';
import { reducer } from '../reducer/reducer';

reducer()

const initialState = {
  appState: initGameState,
  dispatch: () => {}
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};