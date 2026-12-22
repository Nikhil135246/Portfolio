import { createContext, useContext } from "react";

// Context to share loading state across components
export const LoadingContext = createContext({
  isLoaded: false, // loader is gone and the hero model is ready
  onModelReady: () => {},
});

export const useLoadingContext = () => useContext(LoadingContext);
