import CartContext from "./CartContext";



const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        // If item exists, increase quantity
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If item doesnt exist, add to cart with quantity 1
        return [...state, { ...action.payload, quantity: 1 }];
      }
    }

    case 'REMOVE_FROM_CART': {
      return state
        .map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0); // Remove if quantity is 0
    }

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
};


export default cartReducer;

// export const CartProvider = ({ children }) => {
//   const [cart, dispatch] = useReducer(cartReducer, initialState);

//   const addToCart = (product) => {
//     dispatch({ type: "ADD_TO_CART", payload: product });
//   };

//   const removeFromCart = (id) => {
//     dispatch({ type: "REMOVE", payload: { id } });
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);
