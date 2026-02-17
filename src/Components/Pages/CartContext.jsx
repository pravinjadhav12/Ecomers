// import { useContext, useReducer } from "react";
// import { createContext } from "react";
// import CartReducer from "./CartReducer";
// const CartContext = createContext()

// export function useCart(){
//     return useContext(CartContext);
// }
// export function CartProvider({children}){
//     const [cart,dispatch] = useReducer(CartReducer,[])
//     return(
//         <CartContext.Provider value={{cart,dispatch}}>
//             {children}
//         </CartContext.Provider>
//     )
// }
// export default CartContext;


//Chtgpt using prompt
// import React, { createContext, useState, useContext } from "react";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart((prev) => [...prev, product]);
//   };

//   const removeFromCart = (id) => {
//     setCart((prev) => prev.filter((item) => item.id !== id));
//   };

//   const clearCart = () => setCart([]);

//   return (
//     <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);
import { createContext, useContext, useReducer } from "react";
import CartReducer from "./CartReducer";

const CartContext = createContext();
console.log("Cart context:", CartContext);
export function useCart() {
   
  return useContext(CartContext);
  

}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(CartReducer, []);
  
  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE", payload: { id } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
