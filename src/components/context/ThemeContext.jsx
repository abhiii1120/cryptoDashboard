import { createContext } from "react";


export let themeStore = createContext();

export let ThemeContextProvider = ({children}) => {
    const [toggle,setToggle] = useState(false);

    return (
        <themeStore.Provider value={{toggle,setToggle}}>
            {children}
        </themeStore.Provider>
    )
}