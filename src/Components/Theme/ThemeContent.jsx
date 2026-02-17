import { createContext, useContext, useEffect, useState, } from "react";


const ThemeContext = createContext();
function ThemeContent({children}){
    const[ theme,SetTheme]= useState('light')
    const toggleTheme =() =>{
        SetTheme((prev) => (prev === "light" ? "dark" : "light"));  
    };
    // `useEffect(() => {
    //     document.body.className = theme === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark'
    //   }, [theme])`

    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
           
            {children}
            
        </ThemeContext.Provider>
    )
}
const useTheme =() => useContext(ThemeContext)
export{ThemeContent, useTheme}