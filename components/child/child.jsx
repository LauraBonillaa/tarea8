import { useContext } from "react";
import { ProfileContext } from "../../contexts/contextprofile.jsx";

const Child = () =>{
    const { name } = useContext(ProfileContext);
    return(<>
    <p>I´m the ProfileGrandChild, that means I´m the child of ProfileChild {name}</p>
    </>)
}

export default Child;