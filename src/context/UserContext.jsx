import { createContext } from "react";

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const user = { name: "Bhuneshwar", age: 35 }

    return (
        <UserContext.Provider value={user} >
            {children}
        </UserContext.Provider >
    )
}

