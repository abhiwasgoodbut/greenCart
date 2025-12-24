import { useContext, createContext, useState } from "react";

const AppContext = createContext()

export const AppContextProvider = ({children}) => {
    const [user, setUser] = useState(true)
    const [showlogin, setShowlogin] = useState(false)

    const value = {
        user, setUser
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}


export const useAppContext = () => useContext(AppContext)