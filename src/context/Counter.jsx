import { createContext, useState } from "react";


export const CountContext = createContext(null);

export const CountProvider = ({ children }) => {
    const [count, setCount] = useState(0);



    <CountContext.Provider vlaue={{ count, setCount }}>
        {children}
    </CountContext.Provider>
}