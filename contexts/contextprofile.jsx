import { createContext, useState } from "react";

export const ProfileContext = createContext();

export const ContextUseProfile = ({children}) => {

    const [name, setName] = useState("");
    
    return (<>
    <ProfileContext.Provider value={{name, setName}}>
        {children}
    </ProfileContext.Provider>
    </>)
}