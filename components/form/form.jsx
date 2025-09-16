import { ProfileContext } from "../../contexts/contextprofile";
import { useContext, useState } from "react";

const Form = () =>{
    const { name, setName } = useContext(ProfileContext);
    const [inputValue, setInputValue] = useState("");    

    const handleUpdateName = (e) => {
        e.preventDefault();
        setName(inputValue);
    }

    return(<>
  
<input 
    value={inputValue}
    placeholder="Enter text"
    onChange={(e) => setInputValue(e.target.value)}   
/>



    <button onClick={handleUpdateName}>Click Me</button>
    </>)
}

export default Form;