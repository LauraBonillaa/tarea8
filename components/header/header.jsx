import { useContext } from "react";
import {ProfileContext } from "../../contexts/contextprofile.jsx";

const Header = () =>{
    const {name} = useContext(ProfileContext);
    return(<>
    <h1>Welcome, {name}. I´m header</h1>
    </>)
}

export default Header;