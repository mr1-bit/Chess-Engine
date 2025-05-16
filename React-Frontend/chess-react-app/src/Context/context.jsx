

import { createContext, useContext } from 'react';

const AppContext = createContext();

// Export only one version of useAppContext to avoid conflicts
export const useAppContext = () => useContext(AppContext);

export default AppContext;
