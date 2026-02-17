
import { createContext, useContext, useReducer } from "react";

const FavouritesContext = createContext();

export function useFavourites() {
  return useContext(FavouritesContext);
}

export function FavouritesProvider({ children }) {
  const [favourites, dispatch] = useReducer((state, action) => {
    switch(action.type) {
      case 'TOGGLE_FAVOURITE':
        const exists = state.find(item => item.id === action.payload.id);
        return exists ? state.filter(i => i.id !== action.payload.id) : [...state, action.payload];
      case 'CLEAR_FAVOURITES':
        return [];
      default:
        return state;
    }
  }, []);

  return (
    <FavouritesContext.Provider value={{ favourites, dispatch }}>
      {children}
    </FavouritesContext.Provider>
  );
}
