import Child from "../child/child.jsx";
import { useContext } from "react";
import { ProfileContext } from "../../contexts/contextprofile.jsx";

const Father = () =>{
    const { name } = useContext(ProfileContext);
    return(<>
    <p>I´m the ProfileChild of the Profile of {name}</p>
    <Child/>
    </>)
}

export default Father;