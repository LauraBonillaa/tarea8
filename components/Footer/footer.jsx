import { useContext } from "react";
import { ProfileContext} from "../../contexts/contextprofile";


const Footer = () =>{
    const { name } = useContext(ProfileContext);
    return(<>
    <h1>You´re on the footer, {name}</h1>
    </>)
}

export default Footer;