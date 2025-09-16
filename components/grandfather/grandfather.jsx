import Father from "../father/father.jsx";
import { ProfileContext} from "../../contexts/contextprofile.jsx";
import { useContext } from "react";

const Grandfather = () =>{
    const { name } = useContext(ProfileContext);
    return(<>
    <p>Profile of {name}</p>
    <Father/>
    </>)
}

export default Grandfather;